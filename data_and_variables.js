
/*
Defining the SVG's area
*/

//const RFILE = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-2026-11-27T14_04_44.357823(2).json";

//const YDEC = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-counts-years_and_decades-2000_to_2026(1).json";
const YDEC = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-cumulative-counts-years_and_decades-2020s.json";

const YRNK = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-rank_metrics-years_decades-2000s_to_2026(1).json";

const YSCORE = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-rank_metrics-metric_is_score-years_decades-2000s_to_2026.json";

const DATA_2020_SCORE = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-cumulative-rank_metrics-metric_is_score-years_decades-2020s.json";
const DATA_2010_SCORE = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-cumulative-rank_metrics-metric_is_score-years_decades-2010s.json";
const DATA_2010_REL = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-cumulative-counts-years_and_decades-2010s.json";
const DATA_2020_REL = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-cumulative-counts-years_and_decades-2020s.json";
const DATA_GROWTH = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-pct_change-2010_to_2026.json";

//box of anime images
//const ANIME_FOUR = "https://github.com/cad-fka/random_stuff/raw/refs/heads/main/4x4-WebNovel_Anime_Images.svg";
const ANIME_FOUR = "https://raw.githubusercontent.com/cad-fka/random_stuff/a34cbbfb1d2fb5dc6c206c2e332cf1e0c0df72af/Group%2051.svg";

const ANIME_SIX = "https://raw.githubusercontent.com/cad-fka/random_stuff/f8a7fc89696afea42d141b12be4442595e18f0b3/anime_six.svg";
//const RFILE_ = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-test_1_2(1).json";

const WN_MEME = "https://raw.githubusercontent.com/cad-fka/random_stuff/f8a7fc89696afea42d141b12be4442595e18f0b3/meme_webnovel-420_x_600.svg";
const WN_REZERO = "https://raw.githubusercontent.com/cad-fka/random_stuff/f8a7fc89696afea42d141b12be4442595e18f0b3/re_zero-wn-650_369.svg";
const WN_ANIME = "https://raw.githubusercontent.com/cad-fka/random_stuff/a34cbbfb1d2fb5dc6c206c2e332cf1e0c0df72af/Group%2050.svg";
const WN_PLATFORM = "https://raw.githubusercontent.com/cad-fka/random_stuff/a34cbbfb1d2fb5dc6c206c2e332cf1e0c0df72af/Screenshot%202026-12-08%20at%2017-06-31%20%E5%B0%8F%E8%AA%AC%E5%AE%B6%E3%81%AB%E3%81%AA%E3%82%8D%E3%81%86%20-%20%E3%81%BF%E3%82%93%E3%81%AA%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E5%B0%8F%E8%AA%AC%E6%8A%95%E7%A8%BF%E3%82%B5%E3%82%A4%E3%83%88%201.svg";

// pic of a web novel or platform -> wn pipeline meme -> example with re:zero -> famous anime from WNs



// need for a dropdown? or just loop through to make 4 buttons in a div
const DECADE = [
  "1990s",
  "2000s",
  "2010s",
  "2020s",

];

let CHART_GO = false;

// can then just update the inner HTML at each step?
const CAPTION_WN = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Brief History</h2>
    <p class="chart-desc"> How Web Novels got started </p>
</div>
`;

const CAPTION_WN_ADAP = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Popular Adaptations </h2>
    <p class="chart-desc"> Popular adaptations of <abbr>WNs</abbr> </p>
</div>
`;

const CAPTION_WN_PIPE = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> WN -> ? -> Anime </h2>
    <p class="chart-desc"> The <abbr>WN</abbr>-to-Anime Pipeline </p>
</div>
`;

// can always resize an image?
const CAPTION_WN_EX = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> What is a Web Novel?</h2>
    <p class="chart-desc"> Re: Zero Web Novel on Narou </p>
</div>
`;

// can then just update the inner HTML at each step?
const CAPTION_REL_2010 = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Anime Releases</h2>
    <p class="chart-desc"> The cumulative count of anime released in the 2010s, grouped by their source.</p>
</div>
`;

// can then just update the inner HTML at each step?
const CAPTION_REL_2020 = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Anime Releases for the 2020s</h2>
    <p class="chart-desc"> The cumulative count of anime released in the 2020s, grouped by their source.</p>
</div>
`;

// can then just update the inner HTML at each step?
const CAPTION_GROWTH = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Web Novel Growth</h2>
    <p class="chart-desc"> WN growth since 2010</p>
</div>
`;

// can then just update the inner HTML at each step?
const CAPTION_SCORE_2010 = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> MyAnimeList (MAL) Score for the 2010s</h2>
    <p class="chart-desc"> The aggregate user rating for animes rated on <abbr>MAL</abbr> </p>
</div>
`;

// need a link here to explain the score? or just provide it in notes
const CAPTION_SCORE_2020 = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> MyAnimeList (MAL) Score for the 2020s</h2>
    <p class="chart-desc"> The aggregate user rating for animes rated on <abbr>MAL</abbr>  </p>

</div>
`;

const CAPTION_END = `
<div class="chart-title-item" id="chart-title-wn" data-step="1">
    <h2 class="chart-title"> Thank you for reading!</h2>
    

</div>
`;

// need alttext for each image
const ALT_PLATFORM ="Screenshot of the Narou Web Novel Platform";
const ALT_REZERO ="Screenshot of the Re:Zero Web Novel on the Narou platform, translated from Japanese into English";
const ALT_MEME ="4-panel meme about the Web Novel to Anime Pipeline";
const ALT_ANIME ="A collage of covers of Anime adaptations of Web Novels";

const MARGIN = {
  "top": 50,
  //"left": 50,
  "left": 150,
  "right": 10,
  "bottom": 120,
};

// can just make the chart smaller.
//const WIDTH_TOTAL = 1500;
const WIDTH_TOTAL = 525;
//const WIDTH_TOTAL = 850;
//const HEIGHT_TOTAL = 1500;
const HEIGHT_TOTAL = 525;
//const HEIGHT_TOTAL = 850;
const WIDTH = WIDTH_TOTAL - MARGIN.left - MARGIN.right;
const HEIGHT = HEIGHT_TOTAL - MARGIN.top - MARGIN.bottom;


const WIDTH_SVG = WIDTH + MARGIN.left + MARGIN.right;
const HEIGHT_SVG = HEIGHT + MARGIN.top + MARGIN.bottom;

const CONFIG = {
  "files": {
    "counts": YDEC,
    "metrics": YRNK,
  },
  "charts": {
    "counts": {},
    "metrics": {},
  },
  "sizing": {
    "width": WIDTH,
    "height": HEIGHT,
    "margin": MARGIN
  },
};


// need 17 colors
const COLORS = [
  "#deebf7", 
  "#4292c6", 
  "#F37201", 
  "#76e571", 
  "#e5e071",
  "#7176e5",
  "#e57176",
  

];


//need a dict actually 
"Light novel,Game,Visual novel,Other,4-koma manga,Web manga,Music,Novel,Picture book,Card game,Mixed media,Book,Web novel";
const COLOR_DICT = {
  "Original": "#17963c",
  "Manga": "#c1aee9",
  "Unknown":"#8fdf47",
  "Light novel": "#bde927",
  "Game": "#63680b",
  "Visual novel": "#daf9d1",
  "Other":"#693af5",
  "4-koma manga":"#e46092",
  "Web manga":"#929d55",
  "Music":"#c7f2e1",
  "Novel": "#2621da",
 "Picture book": "#8f7ea5",
 "Card game": "#1c42bf",
 "Mixed media": "#ada3cf",
 "Book": "#6730ef",
"Web novel": "#126a09",
"Radio": "#613912",
}
/*

Adding the scales for the X- and Y-axes

*/
// categorical data on the x-axis 
//const X = d3.scaleBand();
//const X_ = d3.scaleLinear();

// numeric data on the y-axis
//const Y = d3.scaleLinear();
//const Y_ = d3.scaleBand();









// alternatively can use d3.create to make a div?
const ANIME_IM = d3.select("#anime_image")
//const ANIME_IM = d3.select("#avicii_viz")
    .append("img")
    .attr("id", "anime_four")
    .attr("width", "50%")
    .attr("height", "50%")
    //.style("object-fit", "cover")
    //https://css-tricks.com/almanac/properties/o/object-fit/
    .style("object-fit", "scale-down")
    .style("overflow", "hidden")
    .style("margin-left", "200px")
    .attr("src", ANIME_FOUR);

    
// probably do not want to hardcode width and height
// https://stackoverflow.com/questions/55941055/how-to-make-svg-responsive-in-d3-with-viewbox
// can go with percentage
// can move to a class
/*
const SOLE_SVG = d3.select("#testing_one_svg")
  .append("svg")
  //.attr("width", WIDTH_SVG + 400)
  .attr("width", '100%')
  .attr("id", "sole-svg")
  //.attr("height", HEIGHT_SVG + 400)
  .attr("height", '100%')

  .attr("viewbox", "0 0 20 20");
*/
/*

const SOLE_IMG = SOLE_SVG.append("image")
  .attr("id", "anime_four")
  .attr("width", "100%")
  //.attr("height", HEIGHT_SVG - 300)
  .attr("height", "100%")
  .attr("x", "-248")
  .attr("y", "0")
  .attr("href", ANIME_FOUR)
  .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);
  
  //.attr("transform", 
    //    `translate(${MARGIN.left}, ${MARGIN.top})`);

const SOLE_2010_REL = SOLE_SVG
.append("g")
  .attr("id", "sole-svg-2010-rel")
  .style("opacity", 0)
  .classed("div_bar_chart", true)
  .classed("chart_add", true)

    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);

const SOLE_2020_REL = SOLE_SVG
.append("g")
  .attr("id", "sole-svg-2020-rel")
  .style("opacity", 0)
  .classed("div_bar_chart", true)

    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);
*/
// need more colors for 14 bars
//const SVG_ANIMA = d3.select("#rex")
// can actually move this into the anim_bar_chart instead so that it can be added later on
// so have image in avicii_viz first, then add this section in after it is removed

const SVG_ANIMA = d3.select("#avicii_viz")
.append("svg")
// Adding attributes
.attr("width", WIDTH_SVG)
.attr("height", HEIGHT_SVG)
.append("g")
    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);

const SVG_2020_REL = d3.select("#barchart2020")
.append("svg")
// Adding attributes
.attr("width", WIDTH_SVG)
.attr("height", HEIGHT_SVG)
.append("g")
    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);


const SVG_2020_SCORE = d3.select("#score2020")
.append("svg")
// Adding attributes
.attr("width", WIDTH_SVG)
.attr("height", HEIGHT_SVG)
.append("g")
    .attr("id","svg-score-2020") 
    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);

// can add aria-labels like umtan
//https://umtan.github.io/alumni-giving-story/
const SVG_2010_SCORE = d3.select("#score2010")
.append("svg")
// Adding attributes
.attr("width", WIDTH_SVG)
.attr("height", HEIGHT_SVG)
.attr("role", "img")
.attr("aria-label", "Cumulative bar chart animating the change in the distribution of Top 10 animes by score for their given release year")
.append("g")
    .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);






/*
const ANIME_BOX =  SVG_ANIMA.append("svg:image")
    .attr("width", WIDTH_SVG)
    .attr("height", HEIGHT_SVG)
    .attr("x", WIDTH_SVG)
    .attr("y", HEIGHT_SVG)
    .attr("xlink:href", ANIME_FOUR);


*/

/*

const ANIME_BOX =  d3.select("#avicii_viz").append("svg:image")
    .attr("width", WIDTH_SVG)
    .attr("height", HEIGHT_SVG)
    .attr("x", WIDTH_SVG)
    .attr("y", HEIGHT_SVG)
    .attr("xlink:href", ANIME_FOUR);


*/
