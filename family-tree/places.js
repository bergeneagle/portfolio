// Family places for the map. Each event names the people it concerns (ids from data.js).
window.PLACES = [
 {id:'borszczow',name:'Borszczów',alt:'now Borshchiv, Ukraine',lat:48.8049,lon:26.0455,ev:[
  ['1902','Esther Sass born',['esther-omens']],
  ['1904','Sophie Sass born',['sophie-sass']]]},
 {id:'negresti',name:'Negrești-Oaș',alt:'Avasfelsőfalu, Romania',lat:47.87,lon:23.43,ev:[
  ['1860','Samuel Levy Weinberger born',['samuel-weinberger']],
  ['1893','Rabbi Pinchas Weinberger buried here',['pinchas-weinberger']],
  ['1895','Rabbi Hillel Weinberger born here or in Nagybánya (sources differ)',['hillel-weinberger']],
  ['1903','Leah Charlotte Grosz died',['leah-grosz']]]},
 {id:'margareten',name:'Margareten',alt:'Marghita, Romania',lat:47.35,lon:22.3333,ev:[
  ['1891','Rabbi Yehoshua Aharon Tzvi Weinberger (the Mahariatz), rabbi of Margareten, died 29 Dec',['mahariatz']],
  ['1907','Rabbi Mordechai Azriel Weinberger born',['mordechai-azriel-weinberger']],
  ['1933','Rabbi Shmuel Zalman Weinberger died, 2 Dec',['shmuel-zalman-weinberger']]]},
 {id:'nagybanya',name:'Nagybánya',alt:'Baia Mare, Romania',lat:47.6567,lon:23.585,ev:[
  ['after 1895','Rabbi Samuel Levy Weinberger came as rabbi and founded a yeshiva',['samuel-weinberger']]]},
 {id:'bratislava',name:'Bratislava',alt:'Pressburg, Pozsony',lat:48.1486,lon:17.1077,ev:[
  ['1810','Rabbi Yechiel Schlesinger born; later a magid in the city, he died here in 1891',['yechiel-yechiel']],
  ['1851','Baron Baruch von Ehrenreich died',['baruch-geiring']],
  ['1852','Rabbi Ya’akov Shmuel Schlesinger born; 50 years baal tokea in the Chevra Shas shul, died 1923',['yaakov-shmuel']],
  ['1883','Gitel Tova Schwartz died',['gitel-schwartz']],
  ['1888','Leah Ilona Schlesinger born',['leah-schlesinger']],
  ['1905','Ruchome Rosa Yoffeh-Schlesinger died',['ruchome-yoffehschlesinger']],
  ['1912','Beila (Betty) Ehrenreich died',['beilabetty-ehrenreich']],
  ['1914','Rabbi Hillel Weinberger married Leah Schlesinger, 11 Feb',['hillel-weinberger','leah-schlesinger']],
  ['1922','Akiva Josef Weinberger born, 30 Jun',['akiva-weinberger']]]},
 {id:'dunajska',name:'Dunajská Streda',alt:'Serdahely, Dunaszerdahely',lat:47.9936,lon:17.6192,ev:[
  ['1925','Samuel Levy Weinberger buried in the Jewish cemetery',['samuel-weinberger']],
  ['1918','Hadassah Lichtenstein buried here',['hadassah-lichtenstein']],
  ['1930s','Rabbi Hillel Weinberger, Rav of Serdahely; Akiva studied in his father’s yeshiva',['hillel-weinberger','akiva-weinberger']],
  ['1944','Ghetto from spring; the Jews were deported to Auschwitz on 15 June',['hillel-weinberger','leah-schlesinger']],
  ['after 1945','About 650 Jews returned and rebuilt the community with Rabbi Yechiel Weinberger’s help; the family believes he was Akiva’s brother',['yechiel-weinberger']]]},
 {id:'auschwitz',name:'Auschwitz-Birkenau',alt:'Oświęcim, Poland',lat:50.0343,lon:19.1784,ev:[
  ['1944','Beila Weinberger, her husband Rabbi Mordechai Azriel and their children were murdered on 25 May',['beila-weinberger']],
  ['1944','Rabbi Hillel Weinberger and Leah were murdered on 18 June (27 Sivan 5704) with their son Levi',['hillel-weinberger','leah-schlesinger','levi-weinberger']]]},
 {id:'sastin',name:'Šaštín',alt:'Sasvár, “Shosberg”',lat:48.6386,lon:17.1489,ev:[
  ['1850','Rabbi Moshe Weinberger, Rosh Beis Din of Shosberg, died 25 Jan',['moshe-weinberger']]]},
 {id:'szikszo',name:'Szikszó',alt:'Hungary',lat:48.2,lon:20.9333,ev:[
  ['1862','Raizel Kalish died, 8 Oct',['raizel-kalish']],
  ['c. 1861','Hadassah Lichtenstein born',['hadassah-lichtenstein']]]},
 {id:'kolomyia',name:'Kolomyia',alt:'Kolomea, Ukraine',lat:48.5312,lon:25.0365,ev:[
  ['1891','Rabbi Hillel Lichtenstein, Av Beis Din of Kolomea, died 18 May',['hillel-lichtenstein']],
  ['1918','Hadassah Lichtenstein died',['hadassah-lichtenstein']]]},
 {id:'veca',name:'Veča',alt:'Vágvecse, near Šaľa',lat:48.16,lon:17.88,ev:[
  ['1814','Rabbi Hillel Lichtenstein born, 24 Nov',['hillel-lichtenstein']]]},
 {id:'galanta',name:'Galanta',alt:'Slovakia',lat:48.19,lon:17.73,ev:[
  ['1816','Raizel Kalish born',['raizel-kalish']],
  ['1837','Hillel Lichtenstein married Raizel',['hillel-lichtenstein','raizel-kalish']]]},
 {id:'malacky',name:'Malacky',alt:'Malacka, Slovakia',lat:48.436,lon:17.0238,ev:[
  ['1851','Beila (Betty) Ehrenreich born, 2 Sep',['beilabetty-ehrenreich']]]},
 {id:'deutschkreutz',name:'Deutschkreutz',alt:'Németkeresztúr, Burgenland',lat:47.6,lon:16.6333,ev:[
  ['1894','Leopold Bruckner born, 11 Jun',['leopold-bruckner']],
  ['1897','Sara Hacker born, 20 Feb',['sara-hacker']],
  ['1924','Breindel (Gertrude) Bruckner born, 21 Jul',['breindel-bruckner']],
  ['1926','Alex Bruckner born, 22 Feb',['alex-bruckner']],
  ['1938','The family distillery and business (Bruckner & Spiegel) were taken in the Aryanization of Burgenland',['leopold-bruckner']]]},
 {id:'vienna',name:'Vienna',alt:'Wien, Austria',lat:48.2082,lon:16.3738,ev:[
  ['1938','Driven from Burgenland, the Bruckners lived in Vienna from 5 April; Leopold was among Burgenland Jews arrested there',['leopold-bruckner','sara-hacker','breindel-bruckner','alex-bruckner','david-bruckner']],
  ['1939–40','The emigration file of the Jewish Community (IKG): petitions, passage forms and Sara’s handwritten plea',['sara-hacker','breindel-bruckner']]]},
 {id:'dachau',name:'Dachau',alt:'Germany',lat:48.27,lon:11.468,ev:[
  ['1939','Leopold Bruckner held in the Dachau and Buchenwald camps in early 1939',['leopold-bruckner']]]},
 {id:'buchenwald',name:'Buchenwald',alt:'near Weimar, Germany',lat:51.0217,lon:11.2483,ev:[
  ['1939','Leopold Bruckner held in the Dachau and Buchenwald camps in early 1939',['leopold-bruckner']]]},
 {id:'berlin',name:'Berlin',alt:'Germany',lat:52.52,lon:13.405,ev:[
  ['1940','Train tickets to Berlin issued for Sara and Gertrud, September; they left Vienna on 8 Oct',['sara-hacker','breindel-bruckner']]]},
 {id:'liverpool',name:'Liverpool',alt:'England',lat:53.4084,lon:-2.9916,ev:[
  ['1940','Alex and David sailed for New York on the Cunard White Star liner Samaria, 7 Nov',['alex-bruckner','david-bruckner']]]},
 {id:'banhida',name:'Bánhida',alt:'Tatabánya, Hungary',lat:47.5667,lon:18.4,ev:[
  ['1942–44','Akiva held in the Bánhida forced labor camp, Oct 1942 to Nov 1944',['akiva-weinberger']]]},
 {id:'schattendorf',name:'Schattendorf',alt:'“Shottendorf”, Austria',lat:47.7,lon:16.5167,ev:[
  ['1944','Akiva transferred to the camp at Schattendorf, November',['akiva-weinberger']]]},
 {id:'mauthausen',name:'Mauthausen',alt:'Austria',lat:48.2567,lon:14.5017,ev:[
  ['1945','Akiva marched to Mauthausen concentration camp',['akiva-weinberger']]]},
 {id:'gunskirchen',name:'Gunskirchen',alt:'Austria',lat:48.1333,lon:13.95,ev:[
  ['1945','Akiva liberated at Gunskirchen in May, still carrying his tefillin',['akiva-weinberger']]]},
 {id:'antwerp',name:'Antwerp',alt:'Belgium',lat:51.2194,lon:4.4025,ev:[
  ['1946–47','Akiva’s last home in Europe; his U.S. visa was issued here on 31 Jan 1947',['akiva-weinberger']]]},
 {id:'rotterdam',name:'Rotterdam',alt:'Netherlands',lat:51.9244,lon:4.4777,ev:[
  ['1947','Akiva sailed on the S.S. Almeria Lykes, 13 Feb',['akiva-weinberger']]]},
 {id:'galveston',name:'Galveston',alt:'Texas',lat:29.3013,lon:-94.7977,ev:[
  ['1947','Akiva landed in America, 3 Mar',['akiva-weinberger']]]},
 {id:'newcumberland',name:'New Cumberland',alt:'Army reception center, Pennsylvania',lat:40.2323,lon:-76.8775,ev:[
  ['1944','Alex entered the U.S. Army, 25 Jul',['alex-bruckner']]]},
 {id:'campcroft',name:'Camp Croft',alt:'Spartanburg, South Carolina',lat:34.8862,lon:-81.8379,ev:[
  ['1944','Alex trained with Company A, 35th Infantry Training Battalion, and was naturalized at Spartanburg, 29 Sep',['alex-bruckner']],
  ['autumn 1944','Alex’s stateside service ended 31 Dec; his overseas service began 1 Jan 1945',['alex-bruckner']]]},
 {id:'ardennes',name:'The Ardennes',alt:'Belgium and Luxembourg',lat:50.1,lon:5.6,ev:[
  ['1945','The 87th Infantry Division, Alex’s division, fought in the Battle of the Bulge in January, around St. Hubert and St. Vith; it is not known whether he had joined it yet',['alex-bruckner']]]},
 {id:'koblenz',name:'Koblenz',alt:'Germany',lat:50.3569,lon:7.5890,ev:[
  ['spring 1945','The 87th Division crossed the Moselle and cleared Koblenz, 16–19 Mar, then crossed the Rhine at Boppard, 25–26 Mar',['alex-bruckner']]]},
 {id:'plauen',name:'Plauen',alt:'Saxony, Germany',lat:50.4950,lon:12.1383,ev:[
  ['spring 1945','The 87th Division drove through Thuringia into Saxony and took Plauen, 17 Apr, ending the war near the Czech border. Alex was wounded somewhere in Germany and received the Purple Heart; whether he was with the 87th then is not known',['alex-bruckner']]]},
 {id:'luckystrike',name:'Camp Lucky Strike',alt:'near Le Havre, France',lat:49.79,lon:0.80,ev:[
  ['summer 1945','Alex staged here with Company G, 347th Infantry, and sailed home from Le Havre; his overseas service ended 10 Jul',['alex-bruckner']]]},
 {id:'meade',name:'Fort Meade',alt:'Maryland',lat:39.1080,lon:-76.7430,ev:[
  ['1946','Alex discharged from the Army, 24 Jun',['alex-bruckner']]]},
 {id:'newyork',name:'New York',alt:'Ellis Island and the Bronx',lat:40.7128,lon:-74.006,ev:[
  ['1940','Alex and David landed in New York on the Samaria, 19 Nov, and went on to their father in Philadelphia',['alex-bruckner','david-bruckner']],
  ['1949','The Farkas family landed on 14 Jan and stayed five weeks; Moses sorted rags for 75 cents an hour before they went on to Chicago',['moshe-farkas','ethel-farkas','farkas-father','rochelle-farkas','jacob-farkas','lory-farkas']],
  ['1939','Leopold’s sister Frida Bruckner lived at 785 Hewitt Place',['leopold-bruckner']],
  ['1939','Leopold landed from Southampton on the SS Europa, 27 Jul; he declared his intention to become a citizen in the Bronx, 4 Mar 1940',['leopold-bruckner']],
  ['1945','Alex landed back in New York with Company G, 347th Infantry, 10 or 11 Jul, after his service in Germany',['alex-bruckner']],
  ['1964','Pinchas Weinberger moved here from Uruguay; in 1998 he lived in Brooklyn',['pinchas-weinberger-jr']]]},
 {id:'philadelphia',name:'Philadelphia',alt:'Pennsylvania',lat:39.9526,lon:-75.1652,ev:[
  ['1940','Leopold moved here from New York in October; naturalized here 21 Nov 1944',['leopold-bruckner']],
  ['1940','The whole family reunited on N. Marshall St., Philadelphia, by 27 Nov: first Alex and David, then Sarah and Gertrud',['leopold-bruckner','sara-hacker','breindel-bruckner','alex-bruckner','david-bruckner']],
  ['1944','Alex registered for the draft while a student at Dobbins Vocational School, and entered the Army here, 25 Jul',['alex-bruckner']],
  ['1947–50','Akiva married Breindel (Gertrude) Bruckner (Pennsylvania county marriage record)',['akiva-weinberger','breindel-bruckner']],
  ['1950','Census: Leopold (wine maker), Sara, Alex (television repairman) and David (movie usher) at 4813 N. Marshall St., 18 Apr',['leopold-bruckner','sara-hacker','alex-bruckner','david-bruckner']],
  ['1952','Akiva naturalized, 15 Dec; living on Ruscomb St.',['akiva-weinberger']]]},
 {id:'teaneck',name:'Teaneck',alt:'New Jersey',lat:40.8976,lon:-74.0159,ev:[
  ['1999','Akiva Josef Weinberger died, 30 Mar',['akiva-weinberger']]]},
 {id:'yokohama',name:'Yokohama',alt:'Japan',lat:35.4437,lon:139.638,ev:[
  ['1940','In the autumn, Sarah and Gertrud boarded the NYK liner Hikawa Maru for Seattle (confirmed by the family)',['sara-hacker','breindel-bruckner']]]},
 {id:'seattle',name:'Seattle',alt:'Washington',lat:47.6062,lon:-122.3321,ev:[
  ['1940','In the autumn, Sarah and Gertrud landed from Japan on the Hikawa Maru, then crossed America by train to Philadelphia',['sara-hacker','breindel-bruckner']]]},
 {id:'vlachovo',name:'Vlachovo',alt:'Ölyvös, now Vilkhivka, Ukraine; Ethel calls it “Alahava”',lat:48.2667,lon:23.0667,ev:[
  ['1908','Ethel (Esther Yasovich) born, 25 Mar, one of six children of a family with a small farm and a store',['ethel-farkas','yasovich-father']],
  ['1923','Ethel’s sister Sura married',['sura-yasovich']],
  ['1938','Ethel came home with David while Moses was in the army; their daughter was born here in December, two days after he came home',['ethel-farkas','farkas-father','rochelle-farkas','moshe-farkas']]]},
 {id:'khust',name:'Khust',alt:'Huszt, now Ukraine; Ethel calls it “Host”',lat:48.1714,lon:23.2897,ev:[
  ['1925','Lazar and Esther Farkas photographed with one of their sons',['lazar-farkas','esther-rosenberg']],
  ['1938','Fleeing antisemitism with only their suitcases, Moses, Ethel and David moved in with Moses’s parents, in a small room next to the family shop',['moshe-farkas','ethel-farkas','farkas-father','lazar-farkas','esther-rosenberg']],
  ['1940','their son born, about 19 months after [daughter]',['jacob-farkas']],
  ['1943','Moses got a 24-hour summons to forced labor at the front; the family left for Budapest',['moshe-farkas','ethel-farkas']]]},
 {id:'budapest',name:'Budapest',alt:'Hungary',lat:47.4979,lon:19.0402,ev:[
  ['1943','Moses escaped the labor-service call-up through an appendix operation at St. John’s Hospital (Szent János)',['moshe-farkas']],
  ['1944','Moses was called up again and deported to Auschwitz; Ethel split up the family so that some might survive',['moshe-farkas','ethel-farkas']],
  ['summer 1944','David was in a Red Cross children’s home and later the ghetto; Ethel was held at a brick works in Buda',['farkas-father','ethel-farkas']],
  ['autumn 1944','Ethel got a Swedish protective pass from Wallenberg’s office, lived in the protected houses, then under a false identity in a rented room',['ethel-farkas','farkas-father']],
  ['1945','Ethel and David liberated by the Soviet army, 11 Jan (by her account)',['ethel-farkas','farkas-father']],
  ['spring 1945','Ethel was jailed for months by the Soviets and then the Hungarians; David, 13, brought her food and found the lawyer who freed her',['ethel-farkas','farkas-father']],
  ['late summer 1945','Moses came home from Germany, so thin she did not recognize him; the family was together again',['moshe-farkas','ethel-farkas','farkas-father','rochelle-farkas','jacob-farkas']]]},
 {id:'jaszfelso',name:'Jászfelsőszentgyörgy',alt:'Hungary, about 60 km east of Budapest',lat:47.5039,lon:19.7894,ev:[
  ['summer 1944','[son], then [daughter], hidden with a Christian family, the G. family, whom Ethel paid every month',['jacob-farkas','rochelle-farkas','ethel-farkas']],
  ['1945','After liberation Ethel walked 5 km from the train to find the two children safe; her brother-in-law later brought them home',['ethel-farkas','jacob-farkas','rochelle-farkas']]]},
 {id:'belsen',name:'Bergen-Belsen',alt:'Germany',lat:52.758,lon:9.907,ev:[
  ['1945','Moses, found by the Allies after collapsing on the death march, spent about nine months recovering here',['moshe-farkas']]]},
 {id:'prague',name:'Prague',alt:'Czech Republic',lat:50.0755,lon:14.4378,ev:[
  ['late summer 1945','Moses passed through on his way home; his brother Mendel wanted him to stay',['moshe-farkas','mendel-farkas']]]},
 {id:'liberec',name:'Liberec',alt:'Czech Republic',lat:50.767,lon:15.0562,ev:[
  ['1946','Leaving Hungary’s antisemitism, the Farkases moved back to Czechoslovakia; an operation here cured Moses’s lungs',['moshe-farkas','ethel-farkas','farkas-father','rochelle-farkas','jacob-farkas']],
  ['1947','[daughter] ([daughter]) born, probably here',['lory-farkas']],
  ['1948','Ethel photographed in Liberec',['ethel-farkas']]]},
 {id:'uruguay',name:'Montevideo',alt:'Uruguay',lat:-34.9011,lon:-56.1645,ev:[
  ['after the war','Rabbi Yechiel Weinberger went to Uruguay',['yechiel-weinberger']],
  ['to 1964','Pinchas Weinberger lived in Uruguay before moving to New York',['pinchas-weinberger-jr']]]},
 {id:'chicago',name:'Chicago',alt:'Illinois',lat:41.8781,lon:-87.6298,ev:[
  ['1949','After five weeks in New York, the Farkas family settled in Chicago with help from the Jewish Family Service',['moshe-farkas','ethel-farkas','farkas-father','rochelle-farkas','jacob-farkas','lory-farkas']],
  ['1950','Moses Farkas, a stamper at a meat-packing plant, lived here with Ethel and their children Dave and his three younger siblings (U.S. census)',['moshe-farkas','ethel-farkas','farkas-father','rochelle-farkas','jacob-farkas','lory-farkas']],
  ['1950s','Moses bought a job at Swift & Company so he would not have to work on Shabbat; he and Ethel bought a nursing home',['moshe-farkas','ethel-farkas']],
  ['1968','[daughter] ([daughter]) married in a Chicago hotel',['lory-farkas']],
  ['1995','Rabbi David Farkas buried at Waldheim Cemetery, Forest Park',['farkas-father']]]},
 {id:'florida',name:'Miami Beach',alt:'Florida',lat:25.7907,lon:-80.13,ev:[
  ['1970','After Moses’s heart attack, he and Ethel moved to Miami Beach and bought a condominium',['moshe-farkas','ethel-farkas']],
  ['1994','Moses Farkas died, aged about 80 by Ethel’s account',['moshe-farkas']],
  ['1995','Ethel Farkas recorded her testimony for the USC Shoah Foundation in Miami Beach, 13 Mar (the video is on YouTube: youtu.be/tTTx9xdDhqo)',['ethel-farkas']]]}
];
// Journeys: stops are place ids, or [lat,lon,label] for an approximate waypoint without a pin.
window.JOURNEYS = [
 {id:'akiva',name:'Akiva: survival and a new life',col:'#2f6b4f',years:'1922–1999',who:'akiva-weinberger',
  stops:['bratislava','dunajska','banhida','schattendorf','mauthausen','gunskirchen','antwerp','rotterdam','galveston','philadelphia','teaneck']},
 {id:'hillel',name:'Rabbi Hillel and Leah',col:'#3f5f8f',years:'1914–1944',who:'hillel-weinberger',
  stops:['bratislava','dunajska','auschwitz']},
 {id:'sara',name:'Sara and Gertrud: the long way round',col:'#b4552f',years:'1938–1940',who:'sara-hacker',
  note:'The 1940 newspaper says they came “via Russia, China and Japan”; the family confirms they sailed from Yokohama to Seattle on the Hikawa Maru. The stops in Russia and Manchuria are drawn approximately.',
  stops:['deutschkreutz','vienna','berlin',[55.75,37.62,'Moscow, Trans-Siberian railway'],[45.75,126.65,'Manchuria, China'],'yokohama','seattle','philadelphia']},
 {id:'leopold',name:'Leopold, Alex and David',col:'#c2410c',years:'1938–1940',who:'leopold-bruckner',
  note:'Leopold planned to go “via London”; Alex and David sailed from the U.K.',
  stops:['deutschkreutz','vienna','dachau','buchenwald',[50.90,-1.40,'Southampton: Leopold sailed on the Europa, July 1939'],'liverpool','newyork','philadelphia']},
 {id:'alex',name:'Alex: the U.S. Army',col:'#8a4b9a',years:'1944–1946',who:'alex-bruckner',
  note:'From his draft card, bonus application, Jewish Welfare Board cards and the return passenger list (347th Infantry, 87th Division). The division’s battles are drawn from its history: he sailed home with Company G, 347th Infantry, but is not on its published roster, so he may have joined only after V-E Day. His records say only that he was wounded in Germany.',
  stops:['philadelphia','newcumberland','campcroft',[40.68,-74.04,'Sailed from the U.S., about 1 Jan 1945'],'ardennes','koblenz','plauen','luckystrike','newyork','meade','philadelphia']},
 {id:'ethel',name:'Ethel Farkas',col:'#5f6f66',years:'1908–1995',who:'ethel-farkas',
  stops:['vlachovo','khust','budapest','jaszfelso','budapest','liberec','newyork','chicago','florida']},
 {id:'moses',name:'Moses Farkas: Auschwitz and home',col:'#7a5c3e',years:'1938–1970',who:'moshe-farkas',
  note:'From Ethel’s testimony. She does not name the town he was deported from or where the death march ended.',
  stops:['khust','budapest','auschwitz','belsen','prague','budapest','liberec','newyork','chicago','florida']}
];

// Captions for the animated journeys: one per stop, [when, what, optional image from img/].
(function(){const C={
akiva:[
 ['30 Jun 1922','Akiva Josef Weinberger is born in Pressburg (Bratislava), son of Rabbi Hillel Weinberger and Leah Schlesinger.'],
 ['1930s','In Dunajská Streda (Serdahely) his father is the Rav, and Akiva studies in his father’s yeshiva.','enc2'],
 ['Oct 1942 – Nov 1944','Akiva is held in the Bánhida forced labor camp. In June 1944 his parents are deported from Serdahely to Auschwitz.'],
 ['Nov 1944','He is moved to the camp at Schattendorf, on the Austrian border.'],
 ['1945','He is marched to Mauthausen concentration camp.'],
 ['May 1945','Liberated at Gunskirchen, still carrying his tefillin.'],
 ['1946–47','Antwerp is his last home in Europe. His U.S. visa is issued here on 31 Jan 1947.'],
 ['13 Feb 1947','He sails from Rotterdam on the S.S. Almeria Lykes.'],
 ['3 Mar 1947','Akiva lands in America at Galveston, Texas.','akiva-tx'],
 ['1947–52','In Philadelphia he marries Breindel (Gertrude) Bruckner, and on 15 Dec 1952 he becomes a citizen.','akiva-nat'],
 ['30 Mar 1999','Akiva dies in Teaneck, New Jersey.','akiva-link']],
hillel:[
 ['11 Feb 1914','Rabbi Hillel Weinberger marries Leah Schlesinger in Pressburg.'],
 ['1930s – 1944','He is the Rav of Dunajská Streda (Serdahely). In spring 1944 the Jews are forced into a ghetto and on 15 June deported.','enc3'],
 ['18 Jun 1944','Rabbi Hillel and Leah are murdered at Auschwitz with their son Levi (27 Sivan 5704).','yv-2009']],
sara:[
 ['1938','Driven out of Deutschkreutz in the Aryanization of Burgenland, the family loses its business, Bruckner & Spiegel.','leo-ari'],
 ['1938–40','In Vienna, Sara fights for a way out through the Jewish Community’s emigration office.','bb-20'],
 ['8 Oct 1940','Sara and Gertrud leave Vienna by train for Berlin.'],
 ['autumn 1940','They cross Russia on the Trans-Siberian railway (route drawn approximately).'],
 ['autumn 1940','Through Manchuria, China, toward Japan (approximate).'],
 ['autumn 1940','At Yokohama they board the NYK liner Hikawa Maru.','ship-hikawa'],
 ['autumn 1940','They land at Seattle and cross America by train.'],
 ['27 Nov 1940','The whole family is together again in Philadelphia.','leo-news']],
leopold:[
 ['1938','Leopold’s firm, Bruckner & Spiegel, is taken in the Aryanization of Burgenland.','leo-ari'],
 ['May 1938','Driven to Vienna, Leopold is among the Burgenland Jews arrested there.','leo-jta1'],
 ['early 1939','He is held in Dachau…'],
 ['early 1939','…and in Buchenwald.'],
 ['27 Jul 1939','Freed, Leopold sails from Southampton on the Europa and lands in New York.','leo-decl'],
 ['7 Nov 1940','His sons Alex and David sail from Liverpool on the Samaria.','ship-samaria'],
 ['19 Nov 1940','The boys land in New York.','samaria-lines'],
 ['27 Nov 1940','Leopold, who landed in New York in July 1939, welcomes his whole family in Philadelphia.','leo-news']],
alex:[
 ['1944','At 18, a student at Dobbins Vocational School, Alex registers for the draft.','alex-draft'],
 ['25 Jul 1944','He enters the U.S. Army at New Cumberland, Pennsylvania.','alex-comp1'],
 ['Jul – Dec 1944','Infantry training at Camp Croft, South Carolina; naturalized at Spartanburg on 29 Sep.','alex-nat1'],
 ['about 1 Jan 1945','His overseas service begins (port of departure not recorded).'],
 ['Jan 1945','His later division, the 87th, fights in the Battle of the Bulge. When Alex joined it is not known.'],
 ['Mar 1945','The 87th crosses the Moselle, clears Koblenz and crosses the Rhine.'],
 ['Apr 1945','The 87th reaches Plauen in Saxony. Alex is wounded in Germany and receives the Purple Heart.','alex-jws1'],
 ['Jul 1945','He sails home from Le Havre with Company G, 347th Infantry, after staging at Camp Lucky Strike.','alex-ret1'],
 ['10–11 Jul 1945','Alex lands in New York.'],
 ['24 Jun 1946','He is discharged at Fort Meade, Maryland.'],
 ['1950','Home in Philadelphia, he receives the Pennsylvania veterans’ bonus.','alex-comp2']],
ethel:[
 ['25 Mar 1908','Esther (Ethel) is born in Vlachovo, one of six children. In Dec 1938 her daughter [daughter] is born here too.'],
 ['1938','Fleeing antisemitism, Ethel, Moses and David move in with his parents in Khust. [son] is born here about 1940.'],
 ['1943 – Jan 1945','In Budapest Ethel survives with a Wallenberg protective pass and false papers; David is in a Red Cross home and the ghetto.'],
 ['1944–45','the two children are hidden with a Christian family in Jászfelsőszentgyörgy.'],
 ['1945','After liberation Ethel is jailed for months; in late summer Moses comes home.'],
 ['1946–48','The family moves to Liberec, Czechoslovakia, where [daughter] is born.'],
 ['14 Jan 1949','They land in America and stay five weeks in New York.'],
 ['1949','A new life in Chicago: Moses works at Swift & Company and they run a nursing home.','census-1950-18'],
 ['13 Mar 1995','In Miami Beach, Ethel records her testimony.','ethel-vha']],
moses:[
 ['1938–43','Moses and his family live with his parents in Khust.'],
 ['1943','In Budapest an appendix operation keeps him out of front-line forced labor, but he is called up again.'],
 ['1944','He is deported to Auschwitz. He speaks German, and a cousin gets him work in the laundry.'],
 ['1945','After the death march he is found by the Allies and recovers for about nine months near Bergen-Belsen.'],
 ['late summer 1945','He passes through Prague, where his brother Mendel asks him to stay.'],
 ['late summer 1945','He finds Ethel in Budapest. She does not recognize him.'],
 ['1946','In Liberec an operation cures his lungs.'],
 ['14 Jan 1949','The family lands in New York.'],
 ['1949','In Chicago he takes a job at Swift & Company so he never has to work on Shabbat.','census-1950-18'],
 ['about 1994','He dies in Miami Beach.']]};
(window.JOURNEYS||[]).forEach(j=>{if(C[j.id])j.caps=C[j.id];});})();

// Photos of the places, from Wikimedia Commons: [title, credit and license, source page].
window.PLACEIMG = {
 auschwitz:['Auschwitz today: the brick barracks of the camp','Nelson Pérez, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Auschwitz_I_-_Birkenau,_O%C5%9Bwi%C4%99cim,_Polonia_-_panoramio_(5).jpg'],
 dachau:['The gate of Dachau concentration camp, 1945','U.S. National Archives (Office of War Information), public domain','https://commons.wikimedia.org/wiki/File:KZDachau1945.jpg'],
 buchenwald:['The Buchenwald gate: “Jedem das Seine” (“To each his own”)','Martin Kraft, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:MK38040_Buchenwald_Lagertor.jpg'],
 mauthausen:['Mauthausen concentration camp today','Rimar, CC BY-SA 3.0 DE, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Mauthausen_concentration_camp,_exterior_view_(cropped).jpg'],
 belsen:['Bergen-Belsen at liberation, April 1945, seen from a guard tower','No. 5 Army Film & Photographic Unit (Sgt H. Oakes), Imperial War Museum, public domain','https://commons.wikimedia.org/wiki/File:The_Liberation_of_Bergen-belsen_Concentration_Camp,_April_1945_BU4711_(cropped).jpg'],
 dunajska:['The old railway station of Dunajská Streda (Dunaszerdahely), around 1930','Restored by CoolKoon, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Dunaszerdahely_dunajska_streda_train_station_1930.jpg'],
 budapest:['Jews wearing the yellow star queue at the Glass House, the Swiss legation’s protected building, Budapest, 1944','Fortepan / Archiv für Zeitgeschichte ETH Zürich / Agnes Hirschi, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Budapest,_V._Vad%C3%A1sz_utca_29._-_Cop,_standing_in_line,_yellow_star.Fortepan_105767.jpg'],
 khust:['Inside the synagogue of Khust','J. Fixler, CC BY-SA 4.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Khust_Synagogue_-_interior.jpg'],
 liberec:['Liberec town hall and square','VitVit, CC BY-SA 4.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Liberec_n%C3%A1m%C4%9Bst%C3%AD_a_radnice_3.jpg'],
 jaszfelso:['Jászfelsőszentgyörgy from the air, with its church','CivertanS, CC BY-SA 4.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:R%C3%B3mai_katolikus_templom,_J%C3%A1szfels%C5%91szentgy%C3%B6rgy.jpg'],
 deutschkreutz:['Deutschkreutz from the air, with its castle','Civertan, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Sopronkereszt%C3%BAr_l%C3%A9gifot%C3%B3.jpg'],
 vienna:['Orthodox Jews in Vienna’s Leopoldstadt, 1915','Pichler, public domain, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Orthodox_Jews_in_Leopoldstadt_1915.JPG'],
 bratislava:['Bratislava (Pressburg) Castle above the Danube','C. Stadler/Bwag, CC BY-SA 4.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Bratislava_-_Burg_(b).JPG'],
 newyork:['Ellis Island from the air','Carol M. Highsmith, Library of Congress, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Aerial_view_of_Ellis_Island,_Jersey_City,_New_Jersey_LCCN2011635626_-_cropped_balance.jpg'],
 antwerp:['Antwerp Central Station, around 1910','Postcard, public domain, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Antwerpen_Centraal_station_1911.jpg'],
 schattendorf:['Schattendorf, Burgenland','Steindy, CC BY-SA 3.0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Schattendorf_-_%C3%9Cberblick_(01).jpg'],
 ardennes:['Men of the 347th Infantry, Alex’s later regiment, on the way to La Roche, Belgium, 13 Jan 1945','U.S. Army Signal Corps (National Archives 111-SC-198849), public domain','https://commons.wikimedia.org/wiki/File:LaRoche1945.jpg'],
 yokohama:['The Hikawa Maru today, preserved at Yokohama','Tokyo538, CC0, via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Hikawa_Maru_at_Yokohama_Port.jpg']
};

// Pictures from the towns' memorial books: [image, caption, book credit, link to the book].
window.PLACEGAL={"deutschkreutz": [["g/town-dk-street", "Deutschkreutz: the Jewish street before 1938 and the entrance to the former synagogue. The picture shows the community, not named relatives.", "Gedenkbuch der untergegangenen Judengemeinden des Burgenlandes, Hugo Gold, 1970, p. 68, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/burgenlandes1970"], ["g/town-dk-students", "Deutschkreutz: yeshiva students in 1927-28, and below them pupils of the local school (no date given). The picture shows the community, not named relatives.", "Kehilat Tsehlim ve-hakhameha, M. A. Z. Kunstlicher and S. Y. Spitzer, 2000, p. 361, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/tseylem2000"], ["g/town-dk-houselist", "A 1938 list of Jewish property in Deutschkreutz: Moses Bruckner is no. 22 (Neugasse 11), and Rosa Hacker, née Müller, no. 31.", "Gold, Gedenkbuch der untergegangenen Judengemeinden des Burgenlandes, 1970, p. 59, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/burgenlandes1970"]], "khust": [["g/town-khust-synagogue", "Khust: the central synagogue. The picture shows the community, not named relatives.", "Hust u-venoteha, part 1, Abraham Fuchs, 2007, p. 27, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/khust2007"], ["g/town-khust-students", "Khust: some of the yeshiva students, 1931-32 (no one named). The picture shows the community, not named relatives.", "Hust u-venoteha, part 1, Abraham Fuchs, 2007, p. 29, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/khust2007"]], "vlachovo": [["g/town-vlachovo-wedding", "Vilkhivka (Vlachovo): a Jewish wedding. The picture shows the community, not named relatives.", "Sefer Marmarosh, S. Y. Gross, 1983, p. 308, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/maramures1983"]], "borszczow": [["g/town-borszczow-dolina", "Borszczów: the Dolina (valley) quarter. The picture shows the community, not named relatives.", "Sefer Borshtshiv, Nachman Blumental, 1960, p. 20, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/borshchiv1960"], ["g/town-borszczow-street", "Borszczów: a house on the main street. The picture shows the community, not named relatives.", "Sefer Borshtshiv, Nachman Blumental, 1960, p. 21, via Project Zikaron, Touro University Libraries", "https://www.zikaron.tourolib.org/borshchiv1960"]], "margareten": [["g/town-margareten-syn", "Margareten (Marghita): the great synagogue. The picture shows the community, not named relatives.", "Sefer yizkor li-kehilat Margaretin, 1979, scan p. 281", "https://www.zikaron.tourolib.org/marghita1979"]], "sastin": [["g/town-sastin-syn", "Shosburg (Šaštín): the synagogue building of 1852, later used for storage (modern photo). The picture shows the community, not named relatives.", "Synagógy na Slovensku (Synagogues in Slovakia), ed. M. Dulla and others, 2004, p. 238", "https://www.zikaron.tourolib.org/slovakiasyn2004"]], "nagybanya": [["g/town-nagybanya-syn", "Nagybánya: the great synagogue, built 1887 (postwar photo). The picture shows the community, not named relatives.", "Emlék Könyv Nagybánya, I. J. Kohen, 1996, scan p. 18", "https://www.zikaron.tourolib.org/nagybanya1996"], ["g/town-nagybanya-inside", "Nagybánya: inside the great synagogue (postwar photo). The picture shows the community, not named relatives.", "Emlék Könyv Nagybánya, I. J. Kohen, 1996, scan p. 18", "https://www.zikaron.tourolib.org/nagybanya1996"]], "galanta": [["g/town-galanta-syn", "Galanta: the Orthodox synagogue. The picture shows the community, not named relatives.", "The Synagogues of Hungary: An Album, Heller and Vajda, 1968, plate 97", "https://www.zikaron.tourolib.org/hungarianshuls1968"]]};
