// Weltkoordinaten sind Spielwerte. Physikalische Größen stehen separat.
const zones={SOL:'Sonnensystem',DEEP:'Ferner Kosmos',NEON:'Neon-Sektor'};
const catalog=[],by={}, planets='mercury venus earth mars jupiter saturn uranus neptune'.split(' ');
const nasa='https://science.nasa.gov/';
function body(id,name,sub,x,y,r,color,radius,gravity,rotation,year,brief,desc,detail,research,question,choices,why,source){
 const obj={id,name,sub,x,y,r,color,radius,gravity,rotation,year,brief,desc,detail,research,question,choices,why,source:source||nasa+id+'/facts/',zone:'SOL',type:planets.includes(id)?'planet':id==='sun'?'stern':'moon'};
 catalog.push(obj);by[id]=obj;return obj
}
body('sun','Sonne','Stern',0,0,262,'#ffb74a',695700,274,'25–35 Tage','–',
'Licht aus dem Herzen unseres Sonnensystems erreicht die Erde in gut acht Minuten.',
'Im Kern der Sonne verschmilzt Wasserstoff zu Helium. Ein kleiner Teil der Masse wird dabei zu Energie. Bis diese Energie aus dem Inneren an die Oberfläche gelangt, vergeht viel mehr Zeit als auf dem Weg von dort zur Erde.',
'Die sichtbare Schicht heißt Photosphäre. Sie ist etwa 5.500 °C heiß. Sonnenflecken erscheinen dunkel, weil starke Magnetfelder dort den Wärmetransport bremsen.',
'Parker Solar Probe fliegt durch die äußere Sonnenatmosphäre. Solar Orbiter beobachtet auch die Polarregionen.',
'Warum sieht man dunkle Flecken auf der Sonne?',['Sie sind kühler als ihre Umgebung.','Dort fehlt Materie.','Es sind Schatten der Erde.'],'Auch ein Sonnenfleck leuchtet. Im Vergleich zur heißeren Umgebung wirkt er dunkel.');
body('mercury','Merkur','Gesteinsplanet',1000,0,74,'#c7beb5',2440,3.7,'58,6 Tage','88 Tage',
'Der kleinste Planet hat an seinen Polen Eis, obwohl er der Sonne am nächsten ist.',
'Zur Mittagszeit kann es auf Merkur rund 430 °C heiß werden. Nachts fällt die Temperatur bis auf −180 °C. Die extrem dünne Gashülle hält kaum Wärme zurück.',
'Die Achse steht fast senkrecht zur Bahnebene. In tiefen Kratern nahe den Polen fällt daher nie direktes Sonnenlicht auf den Boden. Dort kann sich Wassereis halten.',
'MESSENGER kartierte die Oberfläche aus dem Orbit und fand Hinweise auf polare Eisvorkommen. BepiColombo untersucht unter anderem das Magnetfeld.',
'Wie lange dauert es von einem Sonnenaufgang zum nächsten?',['176 Erdtage','24 Stunden','Ein Merkurjahr'],'Merkur dreht sich in zwei Umläufen dreimal um sich selbst. Ein Sonnentag dauert dort zwei Merkurjahre.');
body('venus','Venus','Gesteinsplanet',1800,600,147,'#ffc471',6052,8.87,'243 Tage','225 Tage',
'Unter hellen Wolken liegt die heißeste Planetenoberfläche im Sonnensystem.',
'Venus und Erde sind fast gleich groß. Auf der Venus herrschen am Boden aber rund 465 °C und etwa das 90-Fache des irdischen Luftdrucks auf Meereshöhe.',
'Kohlendioxid in der dichten Atmosphäre erschwert die Abgabe von Wärmestrahlung ins All. Über den vulkanischen Ebenen schweben Wolken aus Schwefelsäure. Das Modell zeigt die Oberfläche ohne Wolkendecke.',
'Die sowjetischen Venera-Lander sendeten Bilder vom Boden. Magellan durchdrang die Wolkendecke mit Radar und kartierte das Gelände.',
'Weshalb ist die Venus heißer als Merkur?',['Wegen ihres starken Treibhauseffekts','Sie ist der Sonne näher.','Sie hat keinen festen Boden.'],'Die dichte CO₂-Atmosphäre bremst die Abstrahlung von Wärme.');
body('earth','Erde','Gesteinsplanet',2900,-455,150,'#56bbff',6371,9.81,'23 h 56 min','365,25 Tage',
'Unser blauer Heimatplanet. Rund 71 % seiner Oberfläche sind von Wasser bedeckt.',
'Von hier oben fällt zuerst das Blau auf. Die Ozeane speichern Wärme und verteilen sie durch Strömungen. Zusammen mit der Atmosphäre prägen sie das Klima unseres Planeten.',
'Die Luft besteht zu rund 78 % aus Stickstoff und 21 % aus Sauerstoff. Tief unter der Gesteinskruste bewegt sich flüssiges Metall im äußeren Kern. Diese Strömungen erzeugen das Erdmagnetfeld.',
'Die Landsat-Satelliten dokumentieren Veränderungen an Land seit 1972. Die ISS und Hubble kannst du im Spiel direkt im Erdorbit besuchen.',
'Warum dauert eine Erdrotation weniger als 24 Stunden?',['Die Erde bewegt sich zugleich um die Sonne.','Der Mond verdeckt die Sonne.','Die Ozeane bremsen das Licht.'],'Nach einer Drehung relativ zu den Sternen muss sich die Erde noch knapp vier Minuten weiterdrehen, bis die Sonne wieder im Süden bzw. Norden steht.');
body('moon','Mond','Erdmond',3117,-593,39,'#dad9d1',1737,1.62,'27,3 Tage','27,3 Tage',
'Unser nächster Nachbar zeigt uns fast immer dieselbe Seite.',
'Der Mond dreht sich in derselben Zeit um sich selbst, in der er die Erde umrundet. Seine Rückseite erlebt deshalb genauso Tag und Nacht wie die vertraute Vorderseite.',
'Die dunklen Flecken heißen Mare, lateinisch für Meere. In Wirklichkeit füllte dünnflüssige Lava vor Milliarden Jahren gewaltige Einschlagbecken und erstarrte zu Basalt.',
'Apollo 11 brachte 1969 die ersten Menschen zum Mond. Der Lunar Reconnaissance Orbiter kartiert selbst kleine Krater und Landestellen.',
'Warum sehen wir fast immer dieselbe Mondseite?',['Eigenrotation und Umlauf dauern gleich lang.','Der Mond dreht sich nie.','Die Rückseite bleibt unbeleuchtet.'],'Diese sogenannte gebundene Rotation findet sich auch bei vielen anderen Monden.');
body('mars','Mars','Gesteinsplanet',3800,500,108,'#ff885f',3390,3.71,'24 h 37 min','687 Tage',
'Roter Staub bedeckt eine kalte Wüste mit Spuren uralter Flüsse.',
'Eisenoxide färben den Boden rostrot. Verzweigte Täler und ausgetrocknete Deltas zeigen, dass hier einmal flüssiges Wasser floss. Heute ist die Atmosphäre dafür meist zu dünn.',
'Olympus Mons ist ein mächtiger Schildvulkan. Weiter östlich erstreckt sich das Grabensystem Valles Marineris über mehr als 4.000 Kilometer. An den Polen lagern Wassereis und gefrorenes CO₂.',
'Perseverance untersucht das alte Flussdelta im Jezero-Krater. Sein kleiner Begleiter Ingenuity demonstrierte den Motorflug in der dünnen Marsluft.',
'Was gibt dem Mars seine Farbe?',['Oxidiertes Eisen','Flüssige Lava','Rote Wolken aus Methan'],'Eisenminerale reagieren mit Sauerstoff und bilden rötliche Oxide.');
body('jupiter','Jupiter','Gasriese',6000,-900,205,'#ffbf90',69911,24.79,'9 h 56 min','11,86 Jahre',
'Der größte Planet dreht sich in weniger als zehn Stunden um seine Achse.',
'Die hellen Zonen und dunklen Bänder sind Wolken in einer Atmosphäre aus Wasserstoff und Helium. Benachbarte Strömungen ziehen oft in entgegengesetzte Richtungen.',
'Der Große Rote Fleck ist ein langlebiger Wirbelsturm. Tiefer im Inneren presst der gewaltige Druck Wasserstoff in einen elektrisch leitfähigen Zustand. Dort entsteht Jupiters starkes Magnetfeld.',
'Galileo erkundete das System der großen Monde. Juno untersucht unter anderem, wie tief die farbigen Wolkenbänder reichen.',
'Wo könnte ein Raumfahrzeug auf Jupiter landen?',['Es gibt keine feste Oberfläche.','Auf dem Großen Roten Fleck','Auf der oberen Wolkendecke'],'Die Gashülle wird nach innen immer dichter. Eine feste Grenze wie auf der Erde fehlt.');
body('io','Io','Jupitermond',5460,-1320,57,'#ffdd74',1822,1.8,'1,77 Tage','1,77 Tage',
'Hunderte Vulkane verändern die Oberfläche dieser kleinen Welt.',
'Jupiter zieht an Io, während Europa und Ganymed seine Bahn leicht verformen. Im Laufe eines Umlaufs wird der Mond immer wieder gestreckt und gestaucht.',
'Die Verformung erwärmt das Innere. Ausbrüche verteilen Schwefelverbindungen über die Oberfläche und färben sie gelb, rot und weiß.',
'Voyager 1 lieferte 1979 die ersten Bilder aktiver Vulkane außerhalb der Erde. Juno nahm die Polarregionen aus der Nähe auf.',
'Was liefert Io so viel Wärme?',['Gezeitenkräfte','Intensive Sonneneinstrahlung','Eine dichte Atmosphäre'],'Gezeiten kneten den Mond regelrecht durch und setzen dabei Wärme frei.',nasa+'jupiter/moons/io/');
body('europa','Europa','Jupitermond',6520,-440,58,'#afdeef',1561,1.31,'3,55 Tage','3,55 Tage',
'Unter dem zerfurchten Eispanzer liegt vermutlich ein salziger Ozean.',
'Die Oberfläche ist von langen, dunklen Linien durchzogen. Nur wenige Einschlagkrater sind erhalten. Das spricht dafür, dass sich die Eiskruste geologisch gesehen erst vor kurzer Zeit erneuert hat.',
'Messungen des Magnetfelds passen zu einer elektrisch leitfähigen Schicht unter dem Eis. Ein Ozean aus Salzwasser könnte dieses Signal erklären. Leben wurde bislang nicht nachgewiesen.',
'Galileo lieferte wichtige Messdaten. Europa Clipper soll bei nahen Vorbeiflügen prüfen, ob der Mond geeignete Bedingungen für Leben bietet.',
'Worauf weisen die Magnetfeldmessungen hin?',['Auf eine leitfähige Schicht','Auf Wälder','Auf flüssige Lava an der Oberfläche'],'Salzhaltiges Wasser unter dem Eis könnte Ströme leiten.',nasa+'jupiter/moons/europa/');
body('saturn','Saturn','Gasriese',8000,300,158,'#f8d59c',58232,10.44,'ca. 10,7 h','29,4 Jahre',
'Seine Ringe bestehen aus unzähligen einzelnen Eisbrocken.',
'Von Weitem wirken Saturns Ringe wie eine glatte Scheibe. Tatsächlich kreisen darin eisige Teilchen vom Staubkorn bis zum großen Brocken auf eigenen Bahnen.',
'Die Schwerkraft kleiner Monde formt Lücken und Wellen in den Ringen. Über dem Nordpol des Planeten zieht ein auffälliges sechseckiges Windband seine Bahn.',
'Cassini flog zwischen Saturn und seinen innersten Ringen hindurch. Die mitgereiste Sonde Huygens landete auf Titan.',
'Was hält die Ringteilchen auf ihren Bahnen?',['Saturns Schwerkraft','Ein festes Gerüst','Der Sonnenwind'],'Jedes Teilchen umkreist Saturn wie ein winziger Mond.');
body('titan','Titan','Saturnmond',8680,-90,74,'#ffaf58',2575,1.35,'15,95 Tage','15,95 Tage',
'Auf Titan regnet es Methan. Flüsse münden in Seen und Meere.',
'Eine dichte Stickstoffatmosphäre verbirgt die Landschaft unter orangefarbenem Dunst. Bei etwa −179 °C ist Wasser so hart gefroren, dass es die Rolle von Gestein übernimmt.',
'Methan verdunstet, bildet Wolken und fällt als Regen. Vor allem in Polnähe sammeln sich flüssiges Methan und Ethan in tiefen Becken.',
'Die ESA-Sonde Huygens fotografierte 2005 beim Abstieg verzweigte Rinnen. Cassini nutzte Radar, um durch den Dunst zu blicken.',
'Was fließt heute in Titans Flüssen?',['Flüssiges Methan','Salzwasser','Geschmolzenes Eisen'],'Bei Titans niedrigen Temperaturen bleibt Methan unter dem dortigen Luftdruck flüssig.',nasa+'saturn/moons/titan/');
body('uranus','Uranus','Eisriese',10000,-600,148,'#7be0eb',25362,8.69,'17 h 14 min','84 Jahre',
'Eine extrem geneigte Drehachse beschert Uranus jahrzehntelange Jahreszeiten.',
'Die Drehachse ist um etwa 98 Grad geneigt. Uranus rollt scheinbar auf seiner Bahn. In der Nähe der Sonnenwende zeigt einer seiner Pole fast direkt zur Sonne.',
'Methan absorbiert einen Teil des roten Lichts. Unter der Gashülle aus Wasserstoff und Helium vermuten Forschende ein heißes, dichtes Gemisch aus Wasser, Methan und Ammoniak.',
'Voyager 2 flog 1986 an Uranus vorbei. Infrarotbilder des James-Webb-Teleskops zeigen feine Ringe und Wolkenstrukturen.',
'Wie lange dauert eine Jahreszeit auf Uranus ungefähr?',['21 Erdjahre','84 Erdtage','Ein Erdjahr'],'Ein Umlauf dauert rund 84 Erdjahre. Ein Viertel davon sind etwa 21 Jahre.');
body('neptune','Neptun','Eisriese',12000,600,143,'#508aff',24622,11.15,'16 h 6 min','165 Jahre',
'Der äußerste Planet ist eine Welt mit rasenden Winden.',
'Neptun erhält nur einen winzigen Bruchteil des Sonnenlichts, das die Erde erreicht. Trotzdem jagen Wolken mit Geschwindigkeiten von über 2.000 km/h durch seine Atmosphäre.',
'In der bläulichen Gashülle bilden sich dunkle Wirbel, die auch wieder verschwinden können. Helle Wolken aus Methaneis schweben darüber.',
'Abweichungen in der Bahn von Uranus führten 1846 zur Entdeckung Neptuns. Voyager 2 passierte ihn 1989. Das Modell zeigt die Wolken in verstärkten Farben.',
'Wie fand man Neptun?',['Durch Berechnungen zur Uranusbahn','Durch einen Besuch auf Triton','Durch eine Sonnenfinsternis'],'Ein unbekannter Planet störte die Bahn von Uranus. Daraus ließ sich seine Position vorhersagen.');
body('triton','Triton','Neptunmond',12520,130,54,'#ddc6bf',1353,.78,'5,88 Tage','5,88 Tage',
'Triton kreist entgegen der Drehrichtung seines Planeten.',
'Die ungewöhnliche Bahn spricht dafür, dass Triton einst ein eigenständiges Objekt war, das Neptun mit seiner Schwerkraft einfing.',
'Gefrorener Stickstoff bedeckt Teile der Oberfläche. Dunkle Fahnen auf den Bildern von Voyager 2 zeigen, dass selbst auf dieser kalten Welt Material ausgestoßen wird.',
'Voyager 2 entdeckte 1989 die dünne Atmosphäre und ungewöhnliche Landschaften mit einem Muster wie auf der Schale einer Zuckermelone.',
'Was ist an Tritons Umlauf besonders?',['Er ist rückläufig.','Er dauert nur Minuten.','Er verläuft durch die Ringe.'],'Er umläuft Neptun entgegen dessen Eigenrotation.',nasa+'neptune/moons/triton/');
function extra(id,name,sub,x,y,r,color,zone,stats,brief,desc,detail,research,source,question,choices,why){
 let o={id,name,sub,x,y,r,color,zone,stats,brief,desc,detail,research,source,question,choices,why,type:zone==='SOL'?'satellite':'deep'};
 catalog.push(o);by[id]=o;return o
}
Object.assign(extra('iss','ISS','Raumstation',0,0,15,'#abbfff','SOL',{'Erster Baustein':'1998','Bahnhöhe':'ca. 400 km','Umlauf':'ca. 90 min','Tempo':'ca. 28.000 km/h'},'Ein Forschungslabor im freien Fall um die Erde.','Auf der Internationalen Raumstation erleben Menschen täglich etwa 16 Sonnenaufgänge. Station und Besatzung fallen gemeinsam um die Erde. Deshalb schweben dort selbst schwere Gegenstände.','Große Solarflächen erzeugen Strom. In den verbundenen Druckmodulen gibt es Labore, Schlafplätze und Trainingsgeräte.','Experimente untersuchen etwa, wie Muskeln, Knochen und Pflanzen auf lange Zeit in Schwerelosigkeit reagieren.','https://www.nasa.gov/international-space-station/space-station-facts-and-figures/','Warum schweben Menschen in der ISS?',['Sie fallen zusammen mit der Station.','Es gibt dort keine Schwerkraft.','Magnete heben sie an.'],'Die ISS bewegt sich seitlich so schnell, dass sie beim Fallen immer wieder die Erde verfehlt.'),{dist:195,phase:2.22,speed:.022});
Object.assign(extra('hubble','Hubble','Weltraumteleskop',0,0,13,'#b3c9f7','SOL',{'Start':'1990','Hauptspiegel':'2,4 m','Servicemissionen':'5','Orbit':'Erdumlaufbahn'},'Ein Teleskop mit freiem Blick über der Erdatmosphäre.','Hubble sammelt Licht aus dem nahen Infrarot, dem sichtbaren und dem ultravioletten Bereich. Über der Atmosphäre stört kein Luftflimmern die Aufnahmen.','Ein gekrümmter Spiegel bündelt das Licht. Spektrografen zerlegen es in seine Farben und verraten so, aus welchen Stoffen Sterne bestehen.','In fünf Wartungsmissionen tauschten Astronauten Instrumente und Bauteile aus. Die Tiefenaufnahmen zeigen Tausende Galaxien auf einem winzigen Himmelsausschnitt.',nasa+'missions/hubble/a-nasa-refresher-on-hubble-facts-for-the-25th-anniversary/','Was ist im Orbit ein Vorteil?',['Kein Flimmern durch die Luft','Die Sterne sind viel näher.','Licht fliegt schneller.'],'Die turbulente Luftschicht unterhalb von Hubble verzerrt das Sternenlicht für das Teleskop nicht.'),{dist:244,phase:3.88,speed:.014});
extra('proxima','Proxima b','Exoplanet',0,0,135,'#ff9970','DEEP',{'Umlauf':'11,2 Tage','Stern':'Roter Zwerg','Bahnabstand':'0,049 AE','Entdeckung':'2016'},'Eine nahe Welt, auf der ein Jahr kaum zwölf Erdtage dauert.','Proxima Centauri b umläuft den sonnennächsten Stern außerhalb unseres Systems. Der kühle rote Zwerg leuchtet viel schwächer als unsere Sonne.','Ob der Planet eine Atmosphäre besitzt und Wasser an der Oberfläche halten kann, ist offen. Die Landschaft im Spiel ist eine künstlerische Vorstellung.','Forschende maßen winzige Verschiebungen im Spektrum des Sterns. Sie verraten, wie ein umlaufender Planet an ihm zieht.',nasa+'exoplanet-catalog/proxima-centauri-b/','Was lässt sich aus dem Taumeln des Sterns ableiten?',['Die Umlaufzeit des Planeten','Die Farbe seiner Ozeane','Die Form seiner Kontinente'],'Die Bewegung wiederholt sich mit jedem Umlauf.');
extra('sgr','Sagittarius A*','Schwarzes Loch',1800,-630,137,'#ffa963','DEEP',{'Entfernung':'ca. 26.000 Lj','Masse':'4 Mio. Sonnen','Ort':'Milchstraße','Sternbild':'Schütze'},'Im Zentrum unserer Galaxie umkreisen Sterne eine unsichtbare Masse.','Die Bahnen dieser Sterne verraten, wie viel Masse auf engstem Raum versammelt ist. Nach innen führt ein Weg, von dem selbst Licht nicht zurückkehren kann.','Diese Grenze heißt Ereignishorizont. Das Leuchten der Umgebung stammt von heißer Materie außerhalb dieser Grenze. Die Darstellung im Spiel ist schematisch.','Das Event Horizon Telescope verbindet Radioteleskope über Kontinente hinweg. Die daraus berechnete Aufnahme zeigt einen hellen Ring um eine dunkle Mitte.','https://www.jpl.nasa.gov/edu/resources/teachable-moment/telescopes-get-extraordinary-view-of-milky-ways-black-hole/','Was leuchtet nahe dem Schwarzen Loch?',['Heiße Materie außerhalb des Horizonts','Der Ereignishorizont selbst','Licht aus dem Inneren'],'Von jenseits des Ereignishorizonts gelangt kein Licht zu uns.');
extra('m51','Whirlpool','Spiralgalaxie · M51',3650,350,193,'#a4bcff','DEEP',{'Entfernung':'ca. 31 Mio. Lj','Katalog':'Messier 51','Begleitgalaxie':'NGC 5195','Sternbild':'Jagdhunde'},'Zwei Galaxien begegnen sich in rund 31 Millionen Lichtjahren Entfernung.','Der Blick von der Erde fällt fast senkrecht auf die Scheibe von M51. Entlang der Spiralarme markieren blaue Sternhaufen und rosa Gaswolken Orte, an denen neue Sterne entstehen.','Die Schwerkraft der kleineren Nachbargalaxie beeinflusst die Form der Spiralarme. Dunkle Staubbänder verschlucken einen Teil des sichtbaren Lichts. Das Spiel zeigt eine Illustration.','Hubbles Aufnahmen lösen einzelne Sternhaufen auf. Im Infraroten lassen sich auch Regionen untersuchen, die im sichtbaren Licht hinter Staub verborgen sind.',nasa+'mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-51/','Was bedeutet die Entfernung in Lichtjahren?',['Wir blicken Millionen Jahre zurück.','Die Galaxie ist so alt.','Sie hat so viele Sterne.'],'Ein Lichtjahr ist die Strecke, die Licht in einem Jahr zurücklegt.');
const base={id:'station',name:'Gateway Alpha',type:'station',sub:'Raumhafen',x:3200,y:100,r:48,color:'#52efda',zone:'SOL',brief:'Docke an und verdopple die Schubkraft deines Schiffs.'};
const gate={id:'wormhole',name:'Anomalie',type:'wormhole',sub:'Wurmloch',x:4500,y:-100,r:78,color:'#c287ff',zone:'SOL',brief:'Durchfliege den Riss in den fiktiven Neon-Sektor.'};
for(const e of [base,gate,...UNIVERSE_NEON]){
 if(!e.zone)e.zone='NEON';
 e.color=e.color||'#c39aff';e.brief=e.brief||e.desc;by[e.id]=e;
}
by.bh.desc=by.bh.brief='Ein dunkler Wirbel im Neon-Sektor. Im fernen Kosmos findest du sein reales Gegenstück Sagittarius A*.';


