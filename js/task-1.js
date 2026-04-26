const liElem = document.querySelectorAll('.item');
console.log(`Number of categories: ${liElem.length}`);

const ulElem = document.querySelectorAll('li.item');
ulElem.forEach(element => {
  const titleElem = element.querySelector('h2');
  const textTitleElem = titleElem.textContent;
  const ulLiElem = element.querySelectorAll('ul>li');
  console.log(`Category: ${textTitleElem} `);
  console.log(`Elements: ${ulLiElem.length} `);
});
