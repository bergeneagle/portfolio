// Places are [longitude, latitude]. Each step moves from one place to the next.
const PL={Halmi:[23.02,47.98],Garany:[21.79,48.53],Kassa:[21.26,48.72],'Świętochłowice':[18.92,50.29],Linz:[14.29,48.31],Paris:[2.35,48.86],Reichenberg:[15.06,50.77],Shosburg:[17.14,48.64],Pezinok:[17.27,48.29],Pressburg:[17.107,48.144],Serdahely:[17.616,47.994],Negresht:[23.43,47.87],Margareten:[22.34,47.34],Khust:[23.30,48.17],Kolomea:[25.04,48.53],Kerestur:[21.36,48.16],Nagybánya:[23.57,47.66],Auschwitz:[19.18,50.03],Mauthausen:[14.52,48.24],Gunskirchen:[13.94,48.13],Vecs:[17.88,48.16],Galanta:[17.73,48.19],Klausenburg:[23.59,46.77],Szikszó:[20.93,48.2],Deutschkreutz:[16.63,47.6],Vienna:[16.37,48.21],Budapest:[19.04,47.5],'Bergen-Belsen':[9.91,52.76],Liberec:[15.06,50.77],Prague:[14.42,50.09],Dachau:[11.43,48.26],Buchenwald:[11.25,51.02],'“Banyhida”':[18.38,47.57],'“Shottendorf”':[16.51,47.71],Antwerp:[4.4,51.22],Rotterdam:[4.48,51.92],Vlachovo:[23.12,48.36],'Jászfelsőszentgyörgy':[19.8,47.5],Jerusalem:[35.23,31.78],'Petah Tikva':[34.89,32.09],Berlin:[13.4,52.5],Moscow:[37.6,55.75],Novosibirsk:[82.9,55],Irkutsk:[104.3,52.3],Manchuria:[126.6,45.8],Yokohama:[139.6,35.4],Seattle:[-122.3,47.6],Philadelphia:[-75.16,39.95],'New York':[-74,40.7],Southampton:[-1.4,50.9],Liverpool:[-2.98,53.4],England:[-0.13,51.5]};
// y: when, c: side color, go: places passed on the way (first is the start), t: what happened, z: a "world around them" section
const JOURNEYS={
wein:{base:'eu',ch:'weinberger',title:'The Weinbergers, from Shosburg to Serdahely',steps:[
{y:'Before 1850',c:'W',go:['Shosburg'],t:'Rabbi Moshe Weinberger heads the rabbinical court. He dies here on 25 January 1850.',z:'hungary'},
{y:'Nine years',c:'W',go:['Shosburg','Pressburg'],t:'His son Pinchas studies in Pressburg under the Ktav Sofer.'},
{y:'About 1853',c:'W',go:['Pressburg','Negresht'],t:'Pinchas goes far to the east and becomes rabbi of Negresht and the Avas district. He serves about forty years.',z:'northeast'},
{y:'1879',c:'W',go:['Negresht','Kolomea'],t:'His son Shmuel Levi marries Hadassah, daughter of Rabbi Hillel Lichtenstein, on 20 August. They spend six years at her father’s court.',z:'kolomea'},
{y:'About 1885',c:'W',go:['Kolomea','Kerestur'],t:'Shmuel Levi becomes rabbi of Kerestur, in the wine country. One of the two books says 1889.'},
{y:'1893',c:'W',go:['Kerestur','Negresht'],t:'Rabbi Pinchas dies on 1 March, and Shmuel Levi takes his father’s seat.'},
{y:'About 1895',c:'W',go:['Negresht','Nagybánya'],t:'His older brother has lost his money and needs the post. Shmuel Levi gives it up to him and moves to Nagybánya.'},
{y:'1906',c:'W',go:['Nagybánya','Serdahely'],t:'On 29 August he is called to Serdahely. He leads it for the rest of his life.',z:'serd1'},
{y:'1914',c:'S',go:['Serdahely','Pressburg'],t:'His son Hillel marries Leah Schlesinger in Pressburg on 11 February and teaches there for ten years.'},
{y:'December 1924',c:'W',go:['Pressburg','Serdahely'],t:'Hillel goes to Serdahely as a judge on its rabbinical court. In 1925 his father dies and he follows him.',z:'serd2'},
{y:'June 1944',c:'X',go:['Serdahely','Auschwitz'],t:'The community is marched to the freight cars on 15 June. On 18 June, 27 Sivan, the train reaches Auschwitz. Rabbi Hillel, Leah and their son Levi are killed.',z:'serd3'}]},
akiva:{base:'eu',ch:'weinberger',title:'Akiva Yosef, from Pressburg to the ship',steps:[
{y:'30 June 1922',c:'W',go:['Pressburg'],t:'Akiva Yosef Weinberger is born.'},
{y:'December 1924',c:'W',go:['Pressburg','Serdahely'],t:'The family moves to Serdahely. He studies in his father’s yeshiva until he is seventeen.',z:'serd2'},
{y:'October 1942',c:'W',go:['Serdahely','“Banyhida”'],t:'After a year in hiding in the forest he is caught and sent to a labor camp. The name is spelled as the family wrote it down, and its place on the map is probable.',z:'serd3'},
{y:'November 1944',c:'X',go:['“Banyhida”','“Shottendorf”'],t:'He is moved to a camp in Austria, probably Schattendorf.'},
{y:'Winter 1944 to 1945',c:'X',go:['“Shottendorf”','Mauthausen'],t:'Death marches run between the camps. He carries his tefillin and a picture of his parents.'},
{y:'May 1945',c:'X',go:['Mauthausen','Gunskirchen'],t:'He is freed at Gunskirchen.'},
{y:'By early 1947',c:'W',dash:1,go:['Gunskirchen','Antwerp'],t:'His last home in Europe is Antwerp. How he got there is not recorded.',z:'serd4'},
{y:'13 February 1947',c:'W',go:['Antwerp','Rotterdam'],t:'He sails on the Almeria Lykes, listed as a student, aged 24. The ship is stamped as seen at Galveston, Texas, on 3 March.'}]},
lich:{base:'eu',ch:'lichtenstein',title:'Rabbi Hillel Lichtenstein, from Vecs to Kolomea',steps:[
{y:'24 November 1814',c:'L',go:['Vecs'],t:'Hillel Lichtenstein is born, by most accounts.'},
{y:'As a young man',c:'L',go:['Vecs','Pressburg'],t:'He studies under the Chatam Sofer, who counts him among his best students.',z:'press1'},
{y:'1837',c:'L',go:['Pressburg','Galanta'],t:'He marries Raizel, daughter of David Kalmas of Galanta. They live there until 1850.'},
{y:'1850',c:'L',go:['Galanta','Margareten'],t:'He becomes rabbi of Margareten.'},
{y:'A few years later',c:'L',go:['Margareten','Klausenburg'],t:'Klausenburg elects him. The district rabbi fights it, he never takes up the post, and in the end the authorities make him leave.'},
{y:'1865 to 1867',c:'L',dash:1,go:['Margareten','Szikszó'],t:'The encyclopedias put him in Szikszó in these years. The family’s records suggest he was there sooner.'},
{y:'1867',c:'L',go:['Szikszó','Kolomea'],t:'He becomes rabbi of Kolomea and stays for the rest of his life. He dies there on 17 May 1891.',z:'kolomea'}]},
lev:{base:'med',ch:'schlesinger',title:'The Lev HaIvri, from Pressburg to Jerusalem',steps:[
{y:'Winter of 1837',c:'S',go:['Pressburg'],t:'Akiva Yosef Schlesinger is born. In 1864 and 1865 he publishes Lev HaIvri.',z:'press1'},
{y:'1870',c:'S',go:['Pressburg','Jerusalem'],t:'He leaves for the Land of Israel and settles in Jerusalem. Only the start and the end are known, not the road between.',dash:1,z:'jerusalem'},
{y:'1878',c:'S',go:['Jerusalem','Petah Tikva'],t:'He is among the founders of Petah Tikva, and buys ten plots there in the name of his father-in-law, Rabbi Hillel Lichtenstein.'},
{y:'29 April 1922',c:'S',go:['Petah Tikva','Jerusalem'],t:'He dies in Jerusalem and is buried on the Mount of Olives. Two months later his niece Leah names her son Akiva Yosef.'}]},
bruck:{base:'pol',ch:'bruckner',title:'The Bruckners, three roads around the world',steps:[
{y:'April 1938',c:'B',go:['Deutschkreutz','Vienna'],t:'The Bruckners are driven out of Deutschkreutz and reach Vienna on 5 April with nothing.',z:'vienna'},
{y:'1938 to 1939',c:'X',go:['Vienna','Dachau','Buchenwald'],t:'Leopold is arrested and held for about fourteen months in Dachau and Buchenwald. By June 1939 he is free.'},
{y:'July 1939',c:'B',go:['Vienna','Southampton','New York'],t:'He goes alone, and lands in New York from the Europa on 27 July. Five weeks later the war begins.'},
{y:'November 1940',c:'F',go:['Liverpool','New York','Philadelphia'],t:'Alex, 14, and David, 11, sail from Liverpool on the Samaria on 7 November. They reach New York on the 19th.'},
{y:'October 1940',c:'H',go:['Vienna','Berlin','Moscow','Novosibirsk','Irkutsk','Manchuria','Yokohama'],t:'War has closed the Atlantic, so Sarah and Gertrude go the other way, by train across the Soviet Union and Manchuria to Japan. The papers name only Russia and China, so the line follows the usual railway.'},
{y:'17 November 1940',c:'H',go:['Yokohama','Seattle'],t:'They cross the Pacific. The family remembers the ship, the Hikawa Maru. They land at Seattle.'},
{y:'27 November 1940',c:'B',go:['Seattle','Philadelphia'],t:'All five are together in Philadelphia, and a newspaper sends a photographer.',z:'phila'}]},
irving:{base:'eu',ch:'farkas',title:'Irving Wolf, through the war and out',steps:[
{y:"About 1934",c:'F',go:["Khust","Reichenberg"],t:"At nineteen Irving goes to the far end of Czechoslovakia and builds a good business in rags and scrap."},
{y:"1939",c:'F',go:["Reichenberg","Khust"],t:"His army service ends after the Germans take over his barracks, and he returns to Khust, now part of Hungary."},
{y:"About 1941 and 1942",c:'F',go:["Khust","Budapest"],t:"He will not serve in the Hungarian army. He is arrested in Budapest and spends 18 months in prison, and later time in a punishment camp."},
{y:"Afterward",c:'F',go:["Budapest","Garany"],t:"Police hold him at the detention camp at Garany, until he gets away."},
{y:"March 1944",c:'F',go:["Garany","Budapest"],t:"The Germans occupy Hungary. In Budapest he helps his brother hide the two younger children."},
{y:"Spring 1944",c:'F',go:["Budapest","Halmi","Khust"],t:"He goes home, very likely by way of Halmi, and reaches Khust before Passover."},
{y:"May 1944",c:'X',go:["Khust","Kassa","Auschwitz"],t:"He goes with his parents to the train. They reach Birkenau on 27 May. Lazar and Esther are murdered."},
{y:"1944",c:'X',go:["Auschwitz","Świętochłowice"],t:"He works at a milling machine in a camp there."},
{y:"January 1945",c:'X',go:["Świętochłowice","Mauthausen"],t:"The camp is emptied, and the prisoners are sent to Mauthausen and its camp at Gusen."},
{y:"May 1945",c:'F',go:["Mauthausen","Linz"],t:"American soldiers free him at Gusen. In Linz he washes dishes for the army and has a suit made."},
{y:"1945",c:'F',go:["Linz","Khust","Budapest"],t:"He goes home to Khust, then leaves for Budapest."},
{y:"1946",c:'F',go:["Budapest","Prague","Paris"],t:"He goes by way of Prague and Paris. On 8 June 1946 he sails from Le Havre to New York."}]},
fark:{base:'eu',ch:'farkas',title:'The Farkas family, 1908 to 1949',steps:[
{y:'25 March 1908',c:'F',go:['Vlachovo'],t:'Ethel Yasovich is born. In 1931 she marries Moses Farkas of Khust.'},
{y:'1938',c:'F',go:['Vlachovo','Khust'],t:'A neighbor tells them to leave everything. With their son David they go to Moses’s parents in Khust.',z:'khust'},
{y:'1943',c:'F',go:['Khust','Budapest'],t:'Moses is given 24 hours to report for forced labor at the front. The family flees to Budapest.',z:'budapest'},
{y:'1944',c:'B',dash:1,go:['Budapest','Auschwitz'],t:'Moses is deported to Auschwitz, where a cousin gets him work in the laundry.'},
{y:'1944',c:'F',go:['Budapest','Jászfelsőszentgyörgy'],t:'“Divide the family, maybe one or two will survive.” Ethel hides the two younger children with a Christian family. David goes to a Red Cross home, and then to the ghetto.'},
{y:'January 1945',c:'F',go:['Budapest'],t:'Ethel is freed in Budapest and finds the children safe.'},
{y:'1945',c:'B',dash:1,go:['Auschwitz','Bergen-Belsen'],t:'Moses survives the death march. It takes nine months near Bergen-Belsen before he can travel.'},
{y:'Late summer 1945',c:'B',dash:1,go:['Bergen-Belsen','Prague','Budapest'],t:'He makes his way home through Prague.'},
{y:'1946',c:'F',go:['Budapest','Liberec'],t:'The family moves to Liberec, where an operation heals Moses’s lungs. On 14 January 1949 they land in America.'}]}
};
// Everyone on one map: [year, place]. "America" is shown at the edge.
const TRACKS=[
{n:'Weinbergers',c:'W',ch:'weinberger',s:[[1840,'Shosburg'],[1853,'Negresht'],[1879,'Kolomea'],[1885,'Kerestur'],[1893,'Negresht'],[1895,'Nagybánya'],[1906,'Serdahely'],[1944.46,'Auschwitz']],end:1945,last:'murdered at Auschwitz, June 1944'},
{n:'Akiva Yosef Weinberger',c:'W',ch:'weinberger-akiva-yosef-weinberger',s:[[1922.5,'Pressburg'],[1924.95,'Serdahely'],[1942.8,'“Banyhida”'],[1945,'Mauthausen'],[1945.35,'Gunskirchen'],[1947,'Antwerp'],[1947.2,'America']]},
{n:'Lichtensteins',c:'L',ch:'lichtenstein',s:[[1840,'Galanta'],[1850,'Margareten'],[1865,'Szikszó'],[1867,'Kolomea']],end:1891.4,last:'Rabbi Hillel died in 1891'},
{n:'Schlesingers',c:'S',ch:'schlesinger',s:[[1840,'Pressburg']],end:1924,last:'Yaakov Shmuel died in 1923'},
{n:'The Lev HaIvri',c:'S',ch:'schlesinger-the-lev-haivri-rabbi-akiva-yosef-schlesinger',s:[[1840,'Pressburg'],[1870,'Jerusalem']],end:1922.3,last:'died in Jerusalem, 1922'},
{n:'Ehrenreichs',c:'E',ch:'schlesinger-the-ehrenreichs',s:[[1840,'Pressburg']],end:1876,last:'Beila married a Schlesinger in 1875'},
{n:'Bruckners and Hackers',c:'B',ch:'bruckner',s:[[1867,'Deutschkreutz'],[1938.3,'Vienna'],[1940.9,'America']]},
{n:'Farkases',c:'F',ch:'farkas',s:[[1874,'Khust'],[1943,'Budapest'],[1946,'Liberec'],[1949,'America']]},
{n:'Omenses',c:'O',ch:'omens',s:[[1901,'America']]}];
