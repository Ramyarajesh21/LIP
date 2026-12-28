/** @typedef {{id:string, slug:string, title:string, description:string, category:string,
 * ageGroups:string[], format:string, language:string, tags:string[], thumbnail?:string,
 * resourceUrl:string, approved:boolean, publicationStatus:'draft'|'published'}} Resource */

/** @type {Resource[]} */
export const resources = [];

export const keys = {
  category: ['human-development','health','family','education','values','heritage','life-skills','digital','nature','peace'],
  age: ['early-years','school','adolescents','youth','adults','seniors','families'],
  format: ['articles','videos','audio','guides','infographics','lessons','activities','cases','research']
};

/** @param {Resource[]} records */
export function filterResources(records, {q, category, age, format}, labels) {
  const keyword = q.trim().toLowerCase();
  return records.filter(r => r.approved && r.publicationStatus === 'published' &&
    (!category || category === r.category) && (!age || r.ageGroups.includes(age)) &&
    (!format || format === r.format) &&
    [r.title, r.description, r.language, ...r.tags, labels.category[r.category],
      labels.format[r.format], ...r.ageGroups.map(id => labels.age[id])]
      .join(' ').toLowerCase().includes(keyword));
}
