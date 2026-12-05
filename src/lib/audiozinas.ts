export type AudiozinasWork = {
  slug: string;
  number: string;
  category: string;
  author: string;
  title: string;
  pageTitle: string;
  duration: string;
  durationIso: string;
  seconds: number;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  blackCover?: boolean;
  gifWidth: number;
  gifPaddingTop?: number;
  gifBell?: boolean;
  soundcloudUrl: string;
  soundcloudTrackId: string;
  description: string;
  seoDescription: string;
  people: string[];
};

export const audiozinasWorks: AudiozinasWork[] = [
  {
    slug: "rosen-mixas",
    number: "01",
    category: "Svečio mix'as",
    author: "Rosen",
    title: "mix'as",
    pageTitle: "Rosen mix'as",
    duration: "24:42",
    durationIso: "PT24M42S",
    seconds: 1482,
    cover: "/audiozinas/rosen.gif",
    coverWidth: 400,
    coverHeight: 568,
    coverAlt: "Juodai baltas koliažas: plytų krūva, juodas paukštis ir plaktukas.",
    gifWidth: 86,
    soundcloudUrl: "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-rosen-mixas",
    soundcloudTrackId: "224259749",
    description:
      "Britė Rachael Melanson savo garso ir vaizdo kūrybą pristato Rosen vardu. Ji - viena iš TARP festivalio užsienio svečių, pasirodysianti rugsėjo aštuonioliktą. Paprašėme Rosen sudaryti mix’ą, atspindintį jos tarpines būsenas. Pati menininkė apibūdino jį kaip naujas harmonijas kuriantį pasaulių susidūrimą. Klausant muzikos per ausines, kompiuterį, parduotuvės ar automobilio aparatūrą ji savaime pasipildo išoriniais garsais: praeivių pokalbių nuotrupomis, viešojo transporto pranešimais, kompiuterio klavišų tarškesiu, vėju, lietumi, paukščių ar vidiniais balsais.",
    seoDescription:
      "Rosen (Rachael Melanson) mix’as apie tarpines būsenas: muzika, kuri susilieja su aplinkos garsais.",
    people: ["Rosen"],
  },
  {
    slug: "daktarai",
    number: "02",
    category: "Svečiai",
    author: "Žygimantas Kudirka ir Adas Gecevičius",
    title: "Daktarai",
    pageTitle: "Daktarai — Žygimantas Kudirka ir Adas Gecevičius",
    duration: "2:31",
    durationIso: "PT2M31S",
    seconds: 151,
    cover: "/audiozinas/daktarai.gif",
    coverWidth: 400,
    coverHeight: 600,
    coverAlt: "Juodai baltas koliažas: akis ir smeigtukas.",
    gifWidth: 70,
    gifPaddingTop: 15,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-daktarai-zygimantas-kudirka-ir-adas-gecevicius",
    soundcloudTrackId: "224200790",
    description:
      "Audiozino svečių rubrika priklauso tarpdisciplininiais projektais užsiimančiai kūrybinei porai - Žygimantui Kudirkai ir Adui Gecevičiui. Šiųmetei TARP festivalio temai dedikuotas darbas - dar viena tarpinių būsenų interpretacija. Pasak autorių, tarpinės būsenos seniau buvo siejamos su išmintimi, aukštesniu žinojimu. Viduramžiais - su erezijomis ir raganystėmis. Šiandien - tai paprasčiausia patologija, neproduktyvumas, kurį reikia gydyti. Bet gydytojai patys nėra apsaugoti nuo ligų, nukrypimų - taigi ir nuo tarpinių būsenų",
    seoDescription:
      "Žygimanto Kudirkos ir Ado Gecevičiaus audiokomiksas apie tarpines būsenas — „Daktarai“.",
    people: ["Žygimantas Kudirka", "Adas Gecevičius"],
  },
  {
    slug: "poezija",
    number: "03",
    category: "Poezija",
    author: "Įvairūs autoriai",
    title: "Poezija",
    pageTitle: "Poezija — dešimt Lietuvos poetų",
    duration: "20:21",
    durationIso: "PT20M21S",
    seconds: 1221,
    cover: "/audiozinas/poezija.gif",
    coverWidth: 500,
    coverHeight: 411,
    coverAlt: "Juodai baltas koliažas: varpas.",
    gifWidth: 127,
    gifPaddingTop: 20,
    gifBell: true,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinaspoezija",
    soundcloudTrackId: "224192430",
    description:
      "Garso režisierius Vladas Dieninis kartu su kuratore Aušra Kaziliūnaite pakvietė dešimt Lietuvos poetų individualioms poezijos skaitymų sesijoms. Jos vyko ne įprastoje įrašų studijoje, o autoriams artimose bei jų kūrybą garsiniu fonu papildančiose erdvėse.\n\nAutoriai/Tekstai\n\nIeva Gudmonaitė - \"Išlydėjimas\"\nDainius Gintalas - \"Stokholmo sindromas\"\nAgnė Žagrakalytė - \"Dabar\"\nBenediktas Januševičius - \"Apie laisvę\"\nDonatas Petrošius - \"Futbolo - D\"\nLaima Kreivytė - \" I.\"\nŽilvinas Andriušis - \"Valstybė\"\nDarius Jurevičius - \"Ant močiutės pagausim senelį\"\nMarius Burokas - \"Stotis - Dzūkų g.\"\nVaiva Grainytė - \"Rūgpienis\"\n\nPoezijos audio rinkinio sudarytojai ir montažo autoriai Vladas Dieninis ir Aušra Kaziliūnaitė.\nGarso operatorius Vladas Dieninis išskyrus \"Apie laisvę\" * ir \"Dabar\" **.\n\n* Įrašė Benediktas Januševičius\n** Įrašė Agnė Žagrakalytė\n\nĮrašyta Vilniuje ir Ustukiuose**\n2015m",
    seoDescription:
      "Dešimt Lietuvos poetų skaito savo eiles autentiškose erdvėse. Garso režisierius Vladas Dieninis, kuratorė Aušra Kaziliūnaitė.",
    people: [],
  },
  {
    slug: "13-09-07-ir-15-08-25",
    number: "04",
    category: "Garsų kompozicija",
    author: "Autorius —",
    title: "13.09.07 & 15.08.25",
    pageTitle: "13.09.07 & 15.08.25 — garso kompozicija",
    duration: "11:28",
    durationIso: "PT11M28S",
    seconds: 688,
    cover: "/audiozinas/kompozicija.gif",
    coverWidth: 400,
    coverHeight: 600,
    coverAlt: "Juodai baltas koliažas: metalinis kibiras.",
    gifWidth: 82,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-130907-150825-autorius",
    soundcloudTrackId: "224199859",
    description: "54°44'55.7\"N 24°56'34.6\"E",
    seoDescription:
      "Anoniminė garso kompozicija „13.09.07 & 15.08.25“ iš TARP audiozino.",
    people: [],
  },
  {
    slug: "pagoniskoji-komedija",
    number: "05",
    category: "Audiokomiksas",
    author: "Gerda Jord ir Gediminas Jakubka",
    title: "Pagoniškoji komedija",
    pageTitle: "Pagoniškoji komedija — Gerda Jord ir Gediminas Jakubka",
    duration: "4:31",
    durationIso: "PT4M31S",
    seconds: 271,
    cover: "/audiozinas/komedija.gif",
    coverWidth: 400,
    coverHeight: 385,
    coverAlt: "Juodai baltas koliažas: šachmatų žirgas.",
    gifWidth: 110,
    gifPaddingTop: 5,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-audiokomiksas-pagoniskoji-komedija",
    soundcloudTrackId: "224193697",
    description:
      "Komiksų kūrėja Gerda Jord ir garso menininkas Gediminas Jakubka savo eksperimentinį audiokomiksą pavadino Pagoniškąja komedija: Sovijus Žengia per aštuonis pragaro ratus, o devintame sutinka sūnų. Raktas į šį darbą galėtų būti pačių autorių parašyta įžanga: „Buvo tamsu, ir Sovijus viską regėjo ausimis. Buvo tamsu, Sovijus leidosi aštuoniais pragaro ratais, apgraibomis laikydamasis už pasmerktų įkalintų vėlių. Buvo tamsu, lyg garsu išraižytais paveikslais, aštuoniais pragaro ratais Sovijus pagaliau priartėjo prie devintojo.”",
    seoDescription:
      "Gerda Jord ir Gediminas Jakubka: eksperimentinis audiokomiksas apie Sovijų ir aštuonis pragaro ratus.",
    people: ["Gerda Jord", "Gediminas Jakubka"],
  },
  {
    slug: "begalybe-i-viena",
    number: "06",
    category: "Audiokomiksas",
    author: "Dominykas Digimas ir Edmundas Seilius",
    title: "∞→1",
    pageTitle: "∞→1 — Dominykas Digimas ir Edmundas Seilius",
    duration: "3:01",
    durationIso: "PT3M1S",
    seconds: 181,
    cover: "/audiozinas/begalybe.gif",
    coverWidth: 400,
    coverHeight: 600,
    coverAlt: "Juodai baltas koliažas: dešros ir žirklės.",
    gifWidth: 72,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-audiokomiksas-dominykas-digimas-ir-edmundas-seilius",
    soundcloudTrackId: "224198312",
    description:
      "Žmogaus mintys - tai terpė, kuri gali būti visiškai nepriklausoma nuo to, kas vyksta aplink. Kartais mintyse susipina daugybė skirtingos informacijos, kai tuo pat metu reikia atlikti visai nesusijusius fizinius veiksmus.\n\nTaip savo audiokomiksą pristato bendrakūrėjai - garso menininkai Dominykas Digimas ir Edmundas Seilius. Šis darbas - tai kelių akimirkų fiksacija, kuomet vienu metu esi tarsi keliuose laiko sluoksniuose. Kūrinyje naudojami Jungo, Markques, Kafkos, Eliade tekstai bei Žižeko ir Jungo audio įrašai iš pokalbių.",
    seoDescription:
      "Dominykas Digimas ir Edmundas Seilius: audiokomiksas apie mintis, laiko sluoksnius ir vienalaikiškumą.",
    people: ["Dominykas Digimas", "Edmundas Seilius"],
  },
  {
    slug: "protarpiais",
    number: "07",
    category: "Garso koliažas",
    author: "Armantas Gečiauskas",
    title: "Protarpiais",
    pageTitle: "Protarpiais — Armantas Gečiauskas",
    duration: "3:20",
    durationIso: "PT3M20S",
    seconds: 200,
    cover: "/audiozinas/protarpiais.jpg",
    coverWidth: 500,
    coverHeight: 500,
    coverAlt: "Juodai baltas koliažas: ranka ir ore kybotis rutulys.",
    gifWidth: 100,
    blackCover: true,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-garso-koliazas-protarpiais",
    soundcloudTrackId: "224195982",
    description:
      "Garso performansų menininkas ir alternatyvių Vilniaus renginių organizatorius Armantas Gečiauskas pristato koliažą ausims „Protarpiai”. Tai - protarpiais užplūstančios sunkiai valdomos emocijos. Raktas į suvaldymą - laiku įjungtas žaismingumas.\n\nbalsas, sintezatorius yamaha pss 390, kiniški kamuoliukai, žaislinė gitara, efektai.\nĮrašyta Panevėžyje.\n2015m",
    seoDescription:
      "Armantas Gečiauskas: garso koliažas „Protarpiais“ apie protarpiais užplūstančias emocijas.",
    people: ["Armantas Gečiauskas"],
  },
  {
    slug: "interviu-su-alessandro-bosetti",
    number: "08",
    category: "Interviu",
    author: "Alessandro Bosetti",
    title: "Interviu",
    pageTitle: "Interviu su Alessandro Bosetti",
    duration: "2:54",
    durationIso: "PT2M54S",
    seconds: 174,
    cover: "/audiozinas/bosetti.gif",
    coverWidth: 400,
    coverHeight: 460,
    coverAlt: "Juodai baltas koliažas: mąstytojo skulptūra ant unitazo.",
    gifWidth: 100,
    soundcloudUrl:
      "https://soundcloud.com/audiovizualinespoezijosfestivalis/tarp-audiozinas-interviu-su-alessandro-bosetti",
    soundcloudTrackId: "224200364",
    description:
      "Alessandro Bosetti - kompozitorius, performansų autorius ir garso režisierius, tyrinėjantis kalbos muzikalumą, o savo eksperimentuose naudojantis kalbinius nesusipratimus, vertimus ir interviu. Jo paties interviu paprašėme į klausimus atsakyti garsais.",
    seoDescription:
      "Alessandro Bosetti interviu, kuriame į klausimus atsakoma garsais.",
    people: ["Alessandro Bosetti"],
  },
];

export const audiozinasIntro =
  "Audiozinas – tai zinas, pakviestas būti garsu.";

export const audiozinasManifesto =
  "Audiozinas – tai zinas, pakviestas būti garsu. Prieš porą metų festivaliui „TARP“ kūrėme popierinį ziną, jubiliejiniam nusprendėme vieną mediją paversti kita, išlaikant įsivaizduojamo popierinio zino struktūrą – svečių rubrikas, interviu, poetų eiles ir komiksus.";

export const audiozinasCredits = {
  editors: ["Aistė Jūrė", "Vladas Dieninis", "Aušra Kaziliūnaitė"],
  design: "Tadas Karpavičius",
  developer: "Stanislovas Mickus",
  voice: "Paulius Markevičius",
};

export const audiozinasTotalSeconds = audiozinasWorks.reduce(
  (total, work) => total + work.seconds,
  0,
);

export const audiozinasTotalLabel = (() => {
  const hours = Math.floor(audiozinasTotalSeconds / 3600);
  const minutes = Math.floor((audiozinasTotalSeconds % 3600) / 60);
  const seconds = audiozinasTotalSeconds % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return hours ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
})();

export const audiozinasSoundcloudUrl =
  "https://soundcloud.com/audiovizualinespoezijosfestivalis";

export function getAudiozinasWork(slug: string): AudiozinasWork | undefined {
  return audiozinasWorks.find((work) => work.slug === slug);
}

export function getWorkNeighbours(slug: string): {
  previous: AudiozinasWork;
  next: AudiozinasWork;
} {
  const index = audiozinasWorks.findIndex((work) => work.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  return {
    previous:
      audiozinasWorks[(safeIndex - 1 + audiozinasWorks.length) % audiozinasWorks.length],
    next: audiozinasWorks[(safeIndex + 1) % audiozinasWorks.length],
  };
}
