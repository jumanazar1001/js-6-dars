//1.length-uzunlik() - matn uzunligi nechta belgidan tashkil topganini aniqlaydi
let Text = "Lorem ipsum, test dolor sit amet dolor";
console.log(text.length);

//2.toUpperCase() - harflarni katta harfga ozgartiradi
console.log(text.toUpperCase());

//2.toLoverCase() - harflarni kichkina harfga oozgartiradi
console.log(text.toLowerCase());

//3.trim() - boshi va ohiridagi bosh joylarni olib tashlaydi
console.log(text.trimStart());
console.log(text.trimEnd());
console.log(text.trim());

//4.includes() - boolean - string tarkibida belgi bor yoki yo'qligini aniqlaydi

//5.startsWith() / endsWith() - string belgisi qaysi harf yoki so'z bilan boshlanishini yoki tugashini aniqlaydi
console.log(text.startsWith('Lorem'));
console.log(text.endsWith('test'));

//6.indexOf() - belgining indexsini aniqlaydi / lastIndexOf() - belgining oxirgi indexsini aniqlaydi
console.log(text.indexOf('dolor'));
console.log(text.lastIndexOf('dolor'));

//7.slice() - belgilarni kesib oladi / substring() - stringdan ma'lumot qismini qirib oladi
console.log(text.slice(-5));
console.log(text.substring(-5));

//8.replace() / replaceAll() - stringdagi belgini boshqa belgi bilan almashtiradi
console.log(text.replace('dolor', 'test'));
console.log(text.replaceAll('dolor', 'test'));

//9.split() - belgilarni ajratib oladi
console.log(text.split(' '));

//10.chartAt() / At() - index boyicha harflarga ulanish uchun ishlatiladi
console.log(text.charAt(10));
console.log(text.at(-1));

//11.repeat()- stringni takrorlaydi
console.log('hi'.repeat(3));

//12.concat()- stringni bir-biriga qoshish uchun ishlatiladi
let text1 = "Hello";
let text2 = "World";
console.log(text1.concat(text2));