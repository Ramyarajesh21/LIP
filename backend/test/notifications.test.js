import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { setTimeout as wait } from 'node:timers/promises';
import nodemailer from 'nodemailer';
import { app } from '../src/app.js';
import { query, closePool } from '../src/db/pool.js';

test('admin notifications against disposable local PostgreSQL', {skip: process.env.RUN_NOTIFICATION_TEST !== 'true'}, async t => {
  assert.equal(process.env.PGHOST, '127.0.0.1');
  assert.equal(process.env.PGDATABASE, 'lip_phase32d1_test');
  t.after(closePool);
  const identity = await query('SELECT current_database() db, inet_server_addr() host');
  assert.deepEqual(identity.rows[0], {db:'lip_phase32d1_test',host:'127.0.0.1'});
  assert.equal((await query("SELECT 1 FROM notification_outbox WHERE status='pending'")).rowCount, 0);
  const messages = [];
  t.mock.method(nodemailer, 'createTransport', () => ({
    async sendMail(message) {
      messages.push(message);
      if (message.subject.includes('Partnership')) throw new Error('mock failure');
      return {accepted:message.to};
    },
  }));
  Object.assign(process.env, {EMAIL_NOTIFICATIONS_ENABLED:'true', SMTP_HOST:'smtp.invalid',
    SMTP_PORT:'587',SMTP_SECURE:'false',SMTP_USER:'test',SMTP_PASS:'test',
    MAIL_FROM:'sender@example.invalid',ADMIN_NOTIFICATION_EMAIL:'admin@example.invalid'});
  const server = app.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(() => server.close());
  const post = (route, body) => fetch('http://127.0.0.1:' + server.address().port + '/api/' + route,
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const count = async () => (await query('SELECT count(*) FROM notification_outbox')).rows[0].count;
  const start = Number(await count());
  const mobile = '+1 (202) 555-0134';
  const name = 'Synthetic Tester';
  const common = {country:'India',region:'Goa',city:'Panaji',preferredLanguage:'English'};
  const cases = [
    ['contact-enquiries','contact_enquiries',{name,mobile,country:'India',preferredLanguage:'English',subject:'General <test>',message:'PRIVATE'}],
    ['get-involved-enquiries','get_involved_enquiries',{name,mobile,...common,ageGroup:'25–59',areaOfInterest:'Education',participationMethod:'Online',declaration:true}],
    ['membership-applications','membership_applications',{fullName:name,mobile,...common,membershipCategory:'Individual',dateOfBirthOrAgeGroup:'18–24'}],
    ['partnership-enquiries','partnership_enquiries',{contactPerson:name,phone:mobile,partnershipArea:'Learning',country:'India'}],
    ['membership-applications','membership_applications',{fullName:name,mobile,dateOfBirthOrAgeGroup:'13–17',guardianDetails:'PRIVATE'}],
  ];
  assert.equal((await post(cases[0][0],{})).status,422);
  assert.equal(Number(await count()),start);
  for (const [index,[route,table,data]] of cases.entries()) {
    const body = {...data,email:crypto.randomUUID()+'@example.invalid',privacyConsent:true};
    const response = await post(route,body);
    assert.equal(response.status,201);
    const {data:{id}} = await response.json();
    const job = async () => (await query("SELECT status FROM notification_outbox WHERE submission_id=$1 AND channel='email'",[id])).rows;
    for (let n=0;n<100 && ['pending','sending'].includes((await job())[0]?.status);n++) await wait(25);
    assert.deepEqual(await job(),[{status:index===3?'failed':'sent'}]);
    const row = (await query('SELECT email,created_at FROM '+table+' WHERE id=$1',[id])).rows[0];
    assert.equal(row.email,body.email);
    const {html,text,to,attachments} = messages[index];
    assert.deepEqual(to,['admin@example.invalid']);
    assert.equal(attachments,undefined);
    assert.ok(text.includes(id) && html.includes(row.created_at.toISOString()));
    assert.doesNotMatch(html+text,/PRIVATE/);
    if (index===4) {
      assert.doesNotMatch(html+text,/Synthetic|555|example.invalid/);
    } else {
      assert.ok(html.includes('tel:+12025550134') && text.includes(mobile) && text.includes(name) &&
        text.includes(body.email) && text.includes('India'));
    }
    if (index===0) {
      assert.match(html,/General &lt;test&gt;/);
      assert.equal((await post(route,body)).status,409);
      await assert.rejects(query("INSERT INTO notification_outbox VALUES ($1,'email','contact','pending')",[id]),{code:'23505'});
    }
    assert.equal(Number(await count()),start+index+1);
  }
  assert.equal(messages.length,cases.length);
  await wait(50);
});
