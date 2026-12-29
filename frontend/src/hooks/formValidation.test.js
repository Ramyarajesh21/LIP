import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fieldError, filterFieldInput } from './formValidation.js';

function control(value, kind, overrides = {}) {
  return {
    value,
    type: 'text',
    required: false,
    checked: false,
    willValidate: true,
    validity: {},
    dataset: { validation: kind },
    ...overrides,
  };
}

test('names allow Unicode letters, marks and internal separators', () => {
  for (const value of ['Ramya', 'Ramya Rajesh', 'R Ramya', "D'Souza", 'Anne-Marie', 'O’Connor', 'José', 'Jose\u0301', 'ரம்யா', '李明']) {
    assert.equal(filterFieldInput(value, 'name'), value);
    assert.equal(fieldError(control(value, 'name')), '');
  }
  for (const value of [' Ramya', 'Ramya ', 'Ramya  Rajesh', 'Ramya123', '😀', '-Ramya', 'Ramya--Rajesh']) {
    assert.ok(fieldError(control(value, 'name')), value);
  }
});

test('typing and pasting remove invalid characters without losing valid name characters', () => {
  for (const [value, expected] of [
    ['123', ''], ['Ramya123', 'Ramya'], ['@#$%', ''], [' Ramya', 'Ramya'],
    ['Ramya  Rajesh', 'Ramya Rajesh'], [" 😀D'Souza42 ", "D'Souza "],
  ]) assert.equal(filterFieldInput(value, 'name'), expected);
});

test('email rejects malformed or whitespace-containing values regardless of provider', () => {
  for (const value of ['ramya@gmail.com', 'ramya@company.org', 'Ramya+tag@sub.company.org', 'ramya@café.fr']) {
    assert.equal(fieldError(control(value, 'email')), '');
  }
  for (const value of ['ramyagmail.com', 'ramya@', 'ram ya@company.org', 'ramya@-company.org', 'ramya..r@company.org']) {
    assert.ok(fieldError(control(value, 'email')), value);
  }
  assert.equal(filterFieldInput(' ramya@company.org ', 'email'), 'ramya@company.org');
});

test('Indian mobile rules stay separate from international phone rules', () => {
  assert.equal(fieldError(control('9876543210', 'indian-mobile')), '');
  for (const value of ['1234567890', '98765abc10', '98765', '98765432100']) {
    assert.ok(fieldError(control(value, 'indian-mobile')), value);
  }
  assert.equal(filterFieldInput('98765abc10😀', 'indian-mobile'), '9876510');
  assert.equal(filterFieldInput('987654321099', 'indian-mobile'), '9876543210');
  assert.equal(fieldError(control('+44 20 7946 0958', 'contact-phone')), '');
  assert.ok(fieldError(control('12345', 'contact-phone')));
  assert.ok(fieldError(control('abc-()', 'phone')));
});

test('required, optional, disabled and native fields retain their individual rules', () => {
  assert.ok(fieldError(control('  ', undefined, { required: true })));
  assert.equal(fieldError(control('  ', 'phone')), '');
  assert.equal(fieldError(control('Acme 12 / R&D, Ltd.', undefined, { required: true })), '');
  assert.equal(fieldError(control('First line!\nSecond line? / 12', undefined, { required: true })), '');
  assert.equal(fieldError(control('', undefined, { required: true, willValidate: false })), '');
  assert.ok(fieldError(control('', undefined, { required: true, type: 'select-one' })));
  assert.ok(fieldError(control('on', undefined, { required: true, type: 'checkbox' })));
  assert.equal(fieldError(control('on', undefined, { required: true, type: 'checkbox', checked: true })), '');
  assert.ok(fieldError(control('example', undefined, { type: 'url', validity: { typeMismatch: true } })));
});
