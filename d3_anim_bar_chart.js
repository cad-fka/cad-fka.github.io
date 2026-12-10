
/*
const RFILE = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-2026-11-27T14_04_44.357823(2).json";

const YDEC = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-counts-years_and_decades-2000_to_2026(1).json";


const YRNK = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-only_sources-rank_metrics-years_decades-2000s_to_2026(1).json";

const RFILE_ = "https://raw.githubusercontent.com/cad-fka/random_stuff/refs/heads/main/decades_sources-test_1_2(1).json";

// need for a dropdown? or just loop through to make 4 buttons in a div
const DECADE = [
  "1990s",
  "2000s",
  "2010s",
  "2020s",

];

// just need to add to innerHTML some buttons
// can also do with d3.select
const BUT = document.querySelector("#dec");



// follow this pattern for binding data
// https://www.freecodecamp.org/news/learn-d3-js-in-5-minutes-c5ec29fb0725/
d3.select('ul')
        .selectAll('li')
        .data(DECADE)
        .join()
        .append('li')
        .text(function(d) { return d; });

const MARGIN = {
  "top":100,
  "left":300,
  "right":50,
  "bottom":200,
};
const WIDTH = 1500 - MARGIN.left - MARGIN.right;
const HEIGHT = 1500- MARGIN.top - MARGIN.bottom;

// categorical data on the x-axis 
const X = d3.scaleBand();
const X_ = d3.scaleLinear();

// numeric data on the y-axis
const Y = d3.scaleLinear();
const Y_ = d3.scaleBand();



console.log(`${MARGIN.left}`);

const CONFIG = {
  "files": {
    "counts": YDEC,
    "metrics": YRNK,
  },
  "charts": {
    "counts": {},
    "metrics": {},
  },
  "": {},
};


// need more colors for 14 bars
const SVG_ANIMA = d3.select("#rex")
//const SVG_ANIMA = d3.select("#avicii_viz")
.append("svg")
// Adding attributes
.attr("width", WIDTH + MARGIN.left + MARGIN.right)
.attr("height", HEIGHT + MARGIN.top + MARGIN.bottom)
//.classed("svg_anima", true)
//.attr("viewbox", "0 0 220 100")
// adding attributes for the chart area
// first, add a generic g (same as a div in regular HTML)
// adjusting width and height to account for 
// adding legend and axes on the left and bottom
.append("g")
.attr("transform", 
    `translate(${MARGIN.left}, ${MARGIN.top})`);


*/

function animecover(){

    return anime_im;

}

function updateProgress(step){

    d3.select(".progress").attr("value", `${step}`);


}

function StickOutline(){
    d3.select("#outline").style("position", "fixed").style("display", "flex");


}

function unstickOutline(){
    d3.select("#outline").style("position", "relative").style("display", "none");
    

}

function showAnimeCover(){
    //d3.selectAll("#anime_image").select("#anime_four").style("opacity", 1);

    /*
    d3.select("#avicii_viz")
    .append("img")
    .attr("id", "anime_four")
    .attr("width", "4%")
    .attr("height", "10%")
    .style("object-fit", "contain")
    .style("overflow", "hidden")
    .attr("src", ANIME_FOUR);
    */

    //d3.selectAll("#avicii_viz").select("img").transition().duration(200).style("display", "none");

    //d3.selectAll("#avicii_viz").select("#anime_four").transition().duration(200).attr("class", "viz");
    //ANIME_IM.transition().duration(200).attr("class", "viz").style("display", "grid");
    //d3.select("#anime_image").transition().duration(200).style("display", "grid");
    //d3.select("#anime_image").transition().duration(200).style("display", "inline-block");
    d3.select("#anime_image").transition().duration(200).style("display", "flex");



}

function hideAnimeCover(){
    //d3.selectAll("#anime_image").select("#anime_four").style("opacity", 0);
    //d3.selectAll("#anime_four").select("img").transition().duration(200).remove();
    //d3.selectAll("#anime_image").select("img").transition().duration(200).remove();

    // 2026-12-03: CAN TRY TO SOVLE WITH DISPLAY:NONE OR MAKING SEPARATE SCROLLY SECTIONS LIKE LINE-TON SO NOTHING GETS REMOVED
    //d3.selectAll("#avicii_viz").select("img").transition().duration(200).remove();
    //d3.selectAll("#avicii_viz").select("img").transition().duration(200).style("display", "none");
    //ANIME_IM.transition().duration(200).style("display", "none");
    d3.select("#anime_image").transition().duration(200).style("display", "none");

}

function showWNimage(link, alt){
    //d3.select("#testing_one_svg").selectAll("#anime_four").transition().duration(200).style("opacity", 1);
    image_solesvg(link, alt);

    
}

function removeG () {
    d3.select("#sole-svg").selectAll("g").remove();

}

function removeSoleSVG() {
    d3.selectAll("#sole-svg").remove();

}

function removeSoleSVGIMG() {
    d3.selectAll("#sole-svg-image").remove();

}

function remove2010rel () {
    d3.select("#sole-svg-2010-rel").remove();

}

function remove2020rel () {
    d3.select("#sole-svg-2020-rel").remove();

}

function remove2020scr () {
    d3.select("#sole-svg-2020-score").remove();

}

function remove2010scr () {
    d3.select("#sole-svg-2010-score").remove();
}

function removeOtherRel2010 (){
    d3.select("#sole-svg-2010-score").remove();
    d3.select("#sole-svg-2020-score").remove();
    d3.select("#sole-svg-2020-rel").remove();

}

function removeOtherScore2020 (){
    d3.select("#sole-svg-2010-score").remove();
    d3.select("#sole-svg-2020-score").remove();
    d3.select("#sole-svg-2010-rel").remove();

}

function removeIMG () {
    d3.select("#sole-svg").selectAll("image").remove();

}

function hideWNimage(){
   // d3.select("#testing_one_svg").selectAll("#anime_four").transition().duration(200).style("opacity", 0);
    d3.select("#sole-svg").selectAll("#anime_four").transition().duration(200).style("opacity", 0.1);
    d3.select("#sole-svg").selectAll("image").html('');
}

// diff charts for scores and releases?
function showChart(){
    d3.select("#sole-svg").selectAll("#anime_four").transition().duration(200).style("opacity", 1);
}
// diff charts for scores and releases?

function hideChart(){
    d3.select("#sole-svg").selectAll("*")
  
      .transition().duration(200).style("opacity", 0.1);
      
      d3.select("#sole-svg").selectAll("g").html('');

}


function showCaptionWN(caption){
    //d3.selectAll("#chart-titles").selectAll("#chart-title-wn").transition().duration(200).style("opacity", 1);
    //d3.select("#chart-title-wn").transition().duration(200).style("display", "block");
    // need to remove HTML from element first?

    d3.select("#chart-title-ex")
      .html(caption)
      .transition().duration(200).style("display", "block");

}

// maybe instead of this, just change the innerHTML?
function hideCaptionWN(){
    //d3.select("#chart-title-wn").transition().duration(200).style("opacity", 0);
    //d3.select("#chart-title-wn").transition().duration(200).style("display", "none");
    d3.select("#chart-title-ex").selectAll("*")
  
      .transition().duration(200).style("opacity", 0.1);
      
      d3.select("#chart-title-ex").selectAll("*").html(null);

}

function showSVG(chart){

  d3.select("#testing_one_svg")
      .html(null)
      .transition().duration(200).style("display", "block");

  draw(chart);

}

function showBarChart(){
    //d3.selectAll("#avicii_viz").select("#barchart").style("opacity", 1);
    //d3.selectAll("#avicii_viz").select("#barchart").transition().duration(200).style("display", "grid");
    //d3.selectAll("#avicii_viz").select("#barchart").transition().duration(200).attr("class", "viz");
    //SVG_ANIMA.transition().duration(200).attr("class", "viz").style("display", "grid");
    d3.select("#avicii_viz").transition().duration(200).style("display", "grid");

    //d3.selectAll("#avicii_viz").select("svg").transition().duration(200).attr("class", "viz").style("display", "grid");

    /*
    const SVG_ANIMA = d3.select("#avicii_viz")
    .append("svg")
    // Adding attributes
    .attr("width", WIDTH_SVG)
    .attr("height", HEIGHT_SVG)
    .attr("id", "barchart")
    .append("g")
        .attr("transform", 
            `translate(${MARGIN.left}, ${MARGIN.top})`);

    return SVG_ANIMA;
    */


}

function showBarChart2010Rel(){
    d3.select("#avicii_viz").transition().duration(200).style("display", "grid");


}



function showBarChart2020Rel(){
    d3.select("#barchart2020").transition().duration(200).style("display", "block");


}


function showBarChart2010Score(){
    d3.select("#score2010").transition().duration(200).style("display", "block");


}

function showBarChart2020Score(){
    d3.select("#score2020").transition().duration(200).style("display", "grid");

}


function hideBarChart(){
    //d3.select("#avicii_viz").style("opacity", 0);

    //d3.selectAll("#avicii_viz").select("#barchart").transition().duration(200).remove();
    //d3.selectAll("#avicii_viz").select("#barchart").style("opacity", 0);
    //d3.selectAll("#avicii_viz").select("#barchart").style("display", "none");
    //SVG_ANIMA.transition().duration(200).style("display", "none");
    //d3.selectAll("#avicii_viz").select("svg").transition().duration(200).style("display", "none");
    d3.select("#avicii_viz").transition().duration(200).style("display", "none");


}



function hideBarChart2010Rel(){

    d3.select("#avicii_viz").transition().duration(100).style("display", "none");


}


function hideBarChart2010Score(){

    d3.select("#score2010").transition().duration(100).style("display", "none");


}

function hideRel2010(){
    d3.select("#testing_one_svg").select("#sole-svg-2010-rel").transition().duration(100).style("opacity", 0);
}

function showRel2010(){
    d3.select("#testing_one_svg").select("#sole-svg-2010-rel").transition().duration(100).style("opacity", 1);
}

function hideBarChart2020Rel(){
    d3.select("#barchart2020").transition().duration(100).style("display", "none");


}

function hideBarChart2020Score(){
    d3.select("#score2020").transition().duration(100).style("display", "none");


}

// 2026-12-03: CAN MAKE AN OBJECT THAT KEEPS TRACK OF CHART AND IMAGE IDS. CAN ADD TO CONFIG LATER

// function for animated bar chart
// 2026-12-03: PROBABLY STILL WANT SEPARATE SVGS FOR THE CHARTS SO THAT ONE CHART DOES NOT GET INTO THE OTHER
// CAN USE ANOTHER DIV FOR THIS ONE?
function barchartScore2010(data, chart) {

  // filter data for decade
  // change year to number, or just filter again for year?

  //console.log("data from barchart after getting data from other function", data[0]);

  data.forEach(
    function (d) {
      d.release_year = Number(d.release_year);
      //console.log(typeof(d.release_year));
    }
  );

  data = data.filter(
       (d) => d.decade === "2010s"
  );

  d3.sort(data, (d) => d.count);

  let new_id = Array(data.length);

  //console.log("this is data inside animated chart after sorting", data[0]);

  data.forEach((item, index) =>

    item['new_id'] = index

    );
  /*
  new_id.forEach((item, index)=> {
    
    data[index]['new_id'] = index;

    console.log(data[index]['new_id']);
  }
  );
  */

  //
  // Setting the time interval
  //

  //loop through each year
  let yearCounter = d3.min(data, function(d) {return d.release_year});

  let yearMax= d3.max(data, function(d) {return d.release_year});

  //let yearCounter = 2010;


  // from
  // https://www.goodmarketing.club/guide/d3-js-flourish-animated-bar-chart-with-line-by-line-code-explanations/
  const yearLoop = setInterval(() => {

      if (yearCounter === yearMax) {
          clearInterval(yearLoop);
          //console.log("yearMax: ", yearMax);
          //CHART_GO = true;

      }

      draw(data.filter(d => d.release_year == yearCounter), chart);
      
      yearCounter += 1;

  }, 2000);



};
function barchart2010(data, chart) {

  // filter data for decade
  // change year to number, or just filter again for year?

  //console.log("data from barchart after getting data from other function", data[0]);

  data.forEach(
    function (d) {
      d.release_year = Number(d.release_year);
      //console.log(typeof(d.release_year));
    }
  );

  data = data.filter(
       (d) => d.decade === "2010s"
  );

  d3.sort(data, (d) => d.count);

  let new_id = Array(data.length);

  //console.log("this is data inside animated chart after sorting", data[0]);

  data.forEach((item, index) =>

    item['new_id'] = index

    );
  /*
  new_id.forEach((item, index)=> {
    
    data[index]['new_id'] = index;

    console.log(data[index]['new_id']);
  }
  );
  */

  //
  // Setting the time interval
  //

  //loop through each year
  let yearCounter = d3.min(data, function(d) {return d.release_year});

  let yearMax= d3.max(data, function(d) {return d.release_year});

  //let yearCounter = 2010;


  // from
  // https://www.goodmarketing.club/guide/d3-js-flourish-animated-bar-chart-with-line-by-line-code-explanations/
  const yearLoop = setInterval(() => {

      if (yearCounter === yearMax) {
          clearInterval(yearLoop);
          //console.log("yearMax: ", yearMax);
          //CHART_GO = true;

      }

      draw(data.filter(d => d.release_year == yearCounter), chart);
      
      yearCounter += 1;

  }, 2000);



};

function barchartScore2020(data, chart) {

  data.forEach(
    function (d) {
      d.release_year = Number(d.release_year);
      //console.log(typeof(d.release_year));
    }
  );

  //data = data.filter(
    //   (d) => d.decade === "2020s"
  //);

  d3.sort(data, (d) => d.release_year);

  let new_id = Array(data.length);

  //console.log("this is data inside animated chart after sorting", data[0]);

  data.forEach((item, index) =>

    item['new_id'] = index

    );
  /*
  new_id.forEach((item, index)=> {
    
    data[index]['new_id'] = index;

    console.log(data[index]['new_id']);
  }
  );
  */

  //
  // Setting the time interval
  //

  //loop through each year
  let yearCounter = d3.min(data, function(d) {return d.release_year});

  let yearMax= d3.max(data, function(d) {return d.release_year});

  //let yearCounter = 2010;


  // from
  // https://www.goodmarketing.club/guide/d3-js-flourish-animated-bar-chart-with-line-by-line-code-explanations/
  const yearLoop = setInterval(() => {

      if (yearCounter === yearMax) {
          clearInterval(yearLoop);
          //console.log("yearMax: ", yearMax);
          CHART_GO = true;
      }

      drawScore_(data.filter(d => d.release_year == yearCounter), chart);
      
      yearCounter += 1;

  }, 3000);



};

// Alternatively, split for every 5 years (excluding 2020s)
// So, that way it can go a bit faster?
function barchart2020(data, chart) {

  // filter data for decade
  // change year to number, or just filter again for year?


  


  //console.log("data from barchart after getting data from other function", data[0]);

  data.forEach(
    function (d) {
      d.release_year = Number(d.release_year);
      //console.log(typeof(d.release_year));
    }
  );

  data = data.filter(
       (d) => d.decade === "2020s"
  );

  d3.sort(data, (d) => d.count);

  let new_id = Array(data.length);

  //console.log("this is data inside animated chart after sorting", data[0]);

  data.forEach((item, index) =>

    item['new_id'] = index

    );
  /*
  new_id.forEach((item, index)=> {
    
    data[index]['new_id'] = index;

    console.log(data[index]['new_id']);
  }
  );
  */

  //
  // Setting the time interval
  //

  //loop through each year
  let yearCounter = d3.min(data, function(d) {return d.release_year});

  let yearMax= d3.max(data, function(d) {return d.release_year});

  //let yearCounter = 2010;


  // from
  // https://www.goodmarketing.club/guide/d3-js-flourish-animated-bar-chart-with-line-by-line-code-explanations/
  const yearLoop = setInterval(() => {

      if (yearCounter === yearMax) {
          clearInterval(yearLoop);
          //console.log("yearMax: ", yearMax);
          CHART_GO = true;
      }

      draw(data.filter(d => d.release_year == yearCounter), chart);
      
      yearCounter += 1;

  }, 3000);



};

function drawRel_(data, chart, year) {

    const HEIGHT = CONFIG['sizing']['height'];
    const WIDTH = CONFIG['sizing']['width'];
    const MARGIN = CONFIG['sizing']['margin'];
    data.forEach(
      function (d) {
        d.release_year = Number(d.release_year);
        //console.log(typeof(d.release_year));
      }
    );


    data = data.filter(d => d.release_year === year);

    d3.sort(data, (d) => d.cum_count);


    console.log("after sorting", data[0]);

    const REXA = []

    d3.range(0, data.length).forEach(
      function (d) {

        let x = d / data.length;
        let jack = d3.interpolateRgbBasis(["orange", "red"])(x)
        //alert(jack);
        REXA.push(jack);
      } 

    );

    const COLOR = d3.scaleOrdinal();

    COLOR.domain(Object.keys(COLOR_DICT));
    //COLOR.range(COLORS);
    COLOR.range(Object.values(COLOR_DICT));
    //COLOR.range(Object.values(REXA));

    const X_A = d3.scaleLinear();
    const Y_A = d3.scaleBand();

    // need to know the max count value, and just plug in the number directly so X_A does not change
    X_A.domain([0, d3.max(data, function(d) {return d.cum_count})]);
    X_A.range([ 0, WIDTH]);

    Y_A.domain(data.map(d => d.source));
    //Y_A.domain(data.map(d => d.new_id));
    Y_A.range([0, HEIGHT]);

    // setting the y-axis 

    chart.append("g")
      .call(d3.axisLeft(Y_A))
      .selectAll("text")
        .classed("yAxis", true);

    // adding Y-axis to a "g" container in the SVG
    
    
    chart.append("g")
      .call(d3.axisBottom(X_A))
      .attr("transform", `translate(0, ${HEIGHT} )`)
      //.attr("transform", `translate(0, 100 )`)
      .attr("id", "x-axis");

      // text is an element in an SVG for showing "text"
      


    // add rects


    // it is showing now
    chart.selectAll("mybars")
      .data(data)
      .enter()
      .append("rect")
        .attr(
          "y", 
          (d, i) => {
            return Y_A(d.source)}
        )
        .attr(
          "x", 
            (d, i) => {return X_A(0)}
        )
        // bandwith needs to be smaller
        // axis bands are on takes the bandwidth
        .attr("height", Y_A.bandwidth())
        .attr("width", (d, i) => {return X_A(0)})

        .style("fill", function(d){ return COLOR(d.source)})

       
        //.style("fill", "green")
        // need a unique color for each bar (T_T)

    chart.selectAll("rect")
      .transition()
      .duration(800)
      //.attr("x", d => X_(d.count))
      .attr("width", d => X_A(d.cum_count))
      .delay((d,i) => {console.log(i); return i*100;});
   

};
function drawGrowth(data, chart) {

    const HEIGHT = CONFIG['sizing']['height'];
    const WIDTH = CONFIG['sizing']['width'];
    const MARGIN = CONFIG['sizing']['margin'];  
    d3.sort(data, (d) => d.pct_change);

    console.log("after sorting", data[0]);

    const REXA = []

    d3.range(0, data.length).forEach(
      function (d) {

        let x = d / data.length;
        let jack = d3.interpolateRgbBasis(["purple", "orange"])(x)
        //alert(jack);
        REXA.push(jack);
      } 

    );

    const COLOR = d3.scaleOrdinal();

    COLOR.domain(Object.keys(COLOR_DICT));
    //COLOR.range(COLORS);
    COLOR.range(Object.values(COLOR_DICT));
    //COLOR.range(Object.values(REXA));

    const X_A = d3.scaleLinear();
    const Y_A = d3.scaleBand();

    // need to know the max count value, and just plug in the number directly so X_A does not change
    X_A.domain([0, d3.max(data, function(d) {return d.pct_change})]);
    X_A.range([ 0, WIDTH]);

    Y_A.domain(data.map(d => d.source));
    //Y_A.domain(data.map(d => d.new_id));
    Y_A.range([0, HEIGHT]);

    // setting the y-axis 

    chart.append("g")
      .call(d3.axisLeft(Y_A))
      .selectAll("text")
        .classed("xaxis", true)
        .attr("transform", "translate(-15, 0) rotate(-5)");

    // adding Y-axis to a "g" container in the SVG
    
    
    chart.append("g")
      .call(d3.axisBottom(X_A))
      .attr("transform", `translate(0, ${HEIGHT} )`)
      //.attr("transform", `translate(0, 100 )`)
      .attr("id", "x-axis");

      // text is an element in an SVG for showing "text"
      


    // add rects


    // it is showing now
    chart.selectAll("mybars")
      .data(data)
      .enter()
      .append("rect")
        .attr(
          "y", 
          (d, i) => {
            return Y_A(d.source)}
        )
        .attr(
          "x", 
            (d, i) => {return X_A(0)}
        )
        // bandwith needs to be smaller
        // axis bands are on takes the bandwidth
        .attr("height", Y_A.bandwidth())
        .attr("width", (d, i) => {return X_A(0)})

        .style("fill", function(d){ return COLOR(d.source)})

       
        //.style("fill", "green")
        // need a unique color for each bar (T_T)
        .classed("barstor", true);

    chart.selectAll("rect")
      .transition()
      .duration(800)
      //.attr("x", d => X_(d.count))
      .attr("width", d => X_A(d.pct_change))
      .delay((d,i) => {console.log(i); return i*500;});
   

};

function drawScore_(data, chart, year) {
  const HEIGHT = CONFIG['sizing']['height'];
  const WIDTH = CONFIG['sizing']['width'];
  const MARGIN = CONFIG['sizing']['margin'];

  data.forEach(
    function (d) {
      d.release_year = Number(d.release_year);
      //console.log(typeof(d.release_year));
    }
  );


    data = data.filter(d => d.release_year === year);

    d3.sort(data, (d) => d.cum_count);


    console.log("after sorting", data[0]);

    const REXA = []

    d3.range(0, data.length).forEach(
      function (d) {

        let x = d / data.length;
        let jack = d3.interpolateRgbBasis(["blue", "turquoise"])(x)
        //alert(jack);
        REXA.push(jack);
      } 

    );

    const COLOR = d3.scaleOrdinal();

    COLOR.domain(Object.keys(COLOR_DICT));
    //COLOR.range(COLORS);
    COLOR.range(Object.values(COLOR_DICT));
    //COLOR.range(Object.values(REXA));

    const X_A = d3.scaleLinear();
    const Y_A = d3.scaleBand();

    // need to know the max count value, and just plug in the number directly so X_A does not change
    X_A.domain([0, d3.max(data, function(d) {return d.cum_count})]);
    X_A.range([ 0, WIDTH]);

    Y_A.domain(data.map(d => d.source));
    //Y_A.domain(data.map(d => d.new_id));
    Y_A.range([0, HEIGHT]);

    // setting the y-axis 

    chart.append("g")
      .call(d3.axisLeft(Y_A))
      .selectAll("text")
        .classed("yAxis", true);

    // adding Y-axis to a "g" container in the SVG
    
    
    chart.append("g")
      .call(d3.axisBottom(X_A))
      .attr("transform", `translate(0, ${HEIGHT} )`)
      //.attr("transform", `translate(0, 100 )`)
      .attr("id", "x-axis");

      // text is an element in an SVG for showing "text"
      


    // add rects


    // it is showing now
    chart.selectAll("mybars")
      .data(data)
      .enter()
      .append("rect")
        .attr(
          "y", 
          (d, i) => {
            return Y_A(d.source)}
        )
        .attr(
          "x", 
            (d, i) => {return X_A(0)}
        )
        // bandwith needs to be smaller
        // axis bands are on takes the bandwidth
        .attr("height", Y_A.bandwidth())
        .attr("width", (d, i) => {return X_A(0)})

        .style("fill", function(d){ return COLOR(d.source)})

       
        //.style("fill", "green")
        // need a unique color for each bar (T_T)
        .classed("barstor", true);

    chart.selectAll("rect")
      .transition()
      .duration(800)
      //.attr("x", d => X_(d.count))
      .attr("width", d => X_A(d.cum_count))
      .delay((d,i) => {console.log(i); return i*500;});
   

};


// can also add the chart as a parameter
function draw(data, chart) {

  //const COLOR = d3.scaleOrdinal(d3.schemeBlues[17]);
  const COLOR = d3.scaleOrdinal();

  //const SVG_ANIMA = chart;
  const HEXA = [];

  // can save these colors and use them again later
  d3.range(0, data.length).forEach(
    function (d) {
      return HEXA.push("#" + Math.floor(Math.random()*16777215).toString(16));
    } 

  );

  const interrgb = d3.interpolateRgbBasis(["purple", "orange"]);

  const REXA = []

  d3.range(0, data.length).forEach(
    function (d) {

      let x = d / data.length;
      let jack = d3.interpolateRgbBasis(["purple", "orange"])(x)
      return REXA.push(jack);
    } 

  );


  /*
  d3.schemeBlues[17].forEach(
    (d) => REXA.push(d)
  );
  */

  console.log(`REXA: ${REXA}`);

  console.log(`HEXA: ${HEXA}`);
  console.log(`Sources: ${data.map(d => d.source)}`);

  

  d3.sort(data, (d) => d.count);
  
  COLOR.domain(data.map(d => d.source));
  //COLOR.range(COLORS);
  COLOR.range(HEXA);
  //COLOR.range(d3.schemeBlues[17]);

  const srce = data.map(d => d.source);
  //console.log(`this is the number of sources ${srce.length}`);
  // sources = 17
  const color = d3.scaleOrdinal()
  .domain(data.map(d => d.source))
  //.range(d3.schemeSet2);
  .range(HEXA);

  //COLOR.unknown('yellow');

  const X_A = d3.scaleLinear();
  const Y_A = d3.scaleBand();

  // need to know the max count value, and just plug in the number directly so X_A does not change
  X_A.domain([0, d3.max(data, function(d) {return d.count})]);
  X_A.range([ 0, WIDTH]);

  Y_A.domain(data.map(d => d.source));
  //Y_A.domain(data.map(d => d.new_id));
  Y_A.range([0, HEIGHT]);
  
  //SVG_ANIMA.append("g")
  chart.append("g")
      .attr("class", "yAxis")
      //.attr("transform", "translate(0,20)")
       .selectAll("text")
      //.classed("xaxis", true)
      .style("font-size", "15")
      .style("color", "white")
      .attr("transform", "translate(-30, 0) rotate(-10)");

  //SVG_ANIMA.append("g")
  chart.append("g")
      .attr("class", "xAxis")
      //.attr("transform", `translate(0, ${HEIGHT} )`);
      .attr("transform", `translate(0, 0 )`);
  
  const yAxis = d3.axisLeft().scale(Y_A).tickPadding(15).tickSize(0).tickSizeOuter(0);

  //const xAxis = d3.axisBottom().scale(X_A).tickSize(0).tickSizeOuter(0);
  const xAxis = d3.axisTop().scale(X_A).tickPadding(15).tickSize(0).tickSizeOuter(0);

  //SVG_ANIMA.select(".yAxis")
  chart.select(".yAxis")
    
    .call(yAxis)
    .selectAll("path").style("stroke-width", "1.75px").style("margin-right", "10px")
    .transition()
    .duration(1000);

  chart.selectAll(".yAxis .tick text").text(function (d) {return d.toUpperCase()});

  
  //SVG_ANIMA.select(".xAxis")
  chart.select(".xAxis")
    
    .call(xAxis)
    .call(g => g.select(".domain").remove())
    .transition()
    .duration(1000)
    ;

  // maybe switch to lollipop, with the circle being colored
  // slimmer side would possibly also help with matching Y-axis with
  
  //const bars = SVG_ANIMA.selectAll(".mybars").data(data, (d) => d.new_id);
  const bars = chart.selectAll(".mybars").data(data, (d) => d.new_id);

  bars.join("rect")
    .attr(
      "y", 
      (d, i) => {
        return Y_A(d.source)}
    )
    .attr(
      "x", 
        (d, i) => {return X_A(0.01)}
    )
    // bandwith needs to be smaller
    // axis bands are on takes the bandwidth
    .attr("height", Y_A.bandwidth() - 10)
    .attr("width", (d, i) => {return X_A(0)})
    .classed("barstor", true)
    .style("opacity", 0.4)
    .style("fill", function(d){ return color(d)})
    .transition()
    .duration(2000)
    .attr("width", (d, i) => {return X_A(d.count)})
    .style("opacity", 1)
    .transition()
      .duration(1200)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);
      //.remove();

  bars.remove();

  //const labels = SVG_ANIMA.selectAll('.text').data(data, (d) => d.new_id);
  const labels = chart.selectAll('.text').data(data, (d) => d.new_id);
    labels.join("text")
       .attr("x", X_A(0.02))
       // works now, hahaha
       // https://duckduckgo.com/?t=ffab&q=d3+position+text+in+the+middle+of+a+band&ia=web
       .attr("y", (d) => Y_A(d.source) + Y_A.bandwidth() / 2)
       .attr("text-anchor", "middle")
       .text((d) => d.count)
       .style("opacity", 0)
    .style("fill", "purple")
    .transition()
    .duration(2000)
    .attr("x", (d, i) => {return X_A(d.count) - 10})
    .style("opacity", 1)
    .transition()
      .duration(2000)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);

  //const title = SVG_ANIMA.selectAll('.chart_title').data(data, (d) => d.new_id);
  // need to set the text to the year and which chart it came from 
  const title = chart.selectAll('.chart_title').data(data, (d) => d.new_id);
    title.join("text")
       .attr("x", WIDTH / 3)
       //.attr("y", HEIGHT - MARGIN.top - 520)
       .attr("y",  900)
       .text((d) => d.release_year)
       .style("opacity", 0.4)
    .style("fill", "blue")
    .transition()
    .duration(1000)
    .style("opacity", 1)
    .transition()
      .duration(1200)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);
  
  /*
  const title = chart.selectAll('.chart_title').data(data, (d) => d.new_id);
    title.join("text")
       .attr("transform", "translate(" + WIDTH / 2 + "," + (HEIGHT + MARGIN.bottom / 2) + ")")
    .style("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", "black")
    .style("font-family", "sans-serif")
    .attr("dy", "1em")
       .text((d) => d.release_year.toUpperCase())
       .style("opacity", 0.4)
    .style("fill", "blue")
    .transition()
    .duration(1000)
    .style("opacity", 1)
    .transition()
      .duration(1200)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);
  */

  // from https://github.com/datavizdad/d3barchartseries_prt2/blob/main/script.js

  // Usually you have a color scale in your chart already


  /*
  // Add one dot in the legend for each name.
  chart.selectAll("mydots")
    .data(srce)
    .enter()
    .append("circle")
      .attr("cx", WIDTH - MARGIN.right + 220)
      .attr("cy", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .attr("r", 7)
      .style("fill", function(d){ return color(d)});

  // Add one dot in the legend for each name.
  chart.selectAll("mylabels")
    .data(srce)
    .enter()
    .append("text")
      .attr("x", WIDTH - MARGIN.right + 230)
      .attr("y", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .style("fill", function(d){ return color(d)})
      .text(function(d){ return d})
      .attr("text-anchor", "left")
      .style("alignment-baseline", "middle")
    .exit()
    .transition()
        .duration(1200)
        .delay(200)
        .style("opacity", 0.0)
        .ease(d3.easeLinear)
        .remove();
  */

  // From this video: https://github.com/datavizdad/d3barchartseries_prt2/blob/main/script.js
  chart.append("text")
    .attr("transform", "translate(" + WIDTH / 2 + "," + (HEIGHT + MARGIN.bottom / 2) + ")")
    .style("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", "black")
    .style("font-family", "sans-serif")
    .attr("dy", "1em")
    .text("Total");
    
};

// Update the chart with new data
function updateChart(data, x, y) {

  const bars = chart.selectAll(".mybars")
    .data(data, d => d.uuid);

  // Remove old bars
  bars.exit()
    .transition()
    .duration(500)
    .attr("width", 0)
    .remove();

  // Add and update bars
  bars.enter()
    .append("rect")
    .attr("class", "bar")
    .attr("x", 0)
    .attr("y", d => y(d.source))
    .attr("height", y.bandwidth())
    .attr("width", 0)
    .merge(bars)
    .transition()
    .duration(1000)
    .attr("width", d => x(d.cum_count));

}
// can also add the chart as a parameter
function drawScore(data, chart) {

  const MARGIN = {
  "top": 50,
  //"left": 50,
  "left": 150,
  "right": 10,
  "bottom": 60,
  };

  // can just make the chart smaller.
  //const WIDTH_TOTAL = 1500;
  const WIDTH_TOTAL = 700;
  //const WIDTH_TOTAL = 850;
  //const HEIGHT_TOTAL = 1500;
  const HEIGHT_TOTAL = 300;
  //const HEIGHT_TOTAL = 850;
  const WIDTH_CHART = WIDTH_TOTAL - MARGIN.left - MARGIN.right;
  const HEIGHT_CHART = HEIGHT_TOTAL - MARGIN.top - MARGIN.bottom;


  const WIDTH_SVG = WIDTH + MARGIN.left + MARGIN.right;
  const HEIGHT_SVG = HEIGHT + MARGIN.top + MARGIN.bottom;



  //const COLOR = d3.scaleOrdinal(d3.schemeBlues[17]);
  const COLOR = d3.scaleOrdinal();

  //const SVG_ANIMA = chart;
  const HEXA = [];

  //const interrgb = d3.interpolateRgbBasis(["purple", "orange"]);

  const REXA = []

  d3.range(0, data.length).forEach(
    function (d) {

      let x = d / data.length;
      let jack = d3.interpolateRgbBasis(["purple", "orange"])(x)
      REXA.push(jack);
    } 

  );


  /*
  d3.schemeBlues[17].forEach(
    (d) => REXA.push(d)
  );
  */

  console.log(`REXA: ${REXA}`);


  d3.sort(data, (d) => d.count);
  
  COLOR.domain(data.map(d => d.source));
  //COLOR.range(COLORS);
  COLOR.range(REXA);
  //COLOR.range(d3.schemeBlues[17]);

  const srce = data.map(d => d.source);
  //console.log(`this is the number of sources ${srce.length}`);
  // sources = 17
  const color = d3.scaleOrdinal()
  .domain(data.map(d => d.source))
  //.range(d3.schemeSet2);
  .range(REXA);

  //COLOR.unknown('yellow');

  const X_A = d3.scaleLinear();
  const Y_A = d3.scaleBand();

  // need to know the max count value, and just plug in the number directly so X_A does not change
  X_A.domain([0, d3.max(data, function(d) {return d.cum_count})]);
  X_A.range([ 0, WIDTH_CHART]);

  Y_A.domain(data.map(d => d.source));
  //Y_A.domain(data.map(d => d.new_id));
  Y_A.range([0, HEIGHT_CHART]);
  
  //SVG_ANIMA.append("g")
  chart.append("g")
      .attr("class", "yAxis")
      //.attr("transform", "translate(0,20)")
       .selectAll("text")
      //.classed("xaxis", true)
      //.style("font-size", "15")
      //.style("color", "white")
      .attr("transform", "translate(-30, 0) rotate(-10)");

  //SVG_ANIMA.append("g")
  chart.append("g")
      .attr("class", "xAxis")
      //.attr("transform", `translate(0, ${HEIGHT} )`);
      .attr("transform", `translate(0, 0 )`);
  
  const yAxis = d3.axisLeft().scale(Y_A).tickPadding(15).tickSize(0).tickSizeOuter(0);

  chart.selectAll(".yAxis .tick text").text(function (d) {return d.toUpperCase()});


  //const xAxis = d3.axisBottom().scale(X_A).tickSize(0).tickSizeOuter(0);
  const xAxis = d3.axisTop().scale(X_A).tickPadding(15).tickSize(0).tickSizeOuter(0);

  //SVG_ANIMA.select(".yAxis")
  chart.select(".yAxis")
    
    .call(yAxis)
    //.selectAll("path").style("stroke-width", "1.75px").style("margin-right", "10px")
    .transition()
    .duration(500);

  chart.selectAll(".yAxis .tick text").text(function (d) {return d.toUpperCase()});

  
  //SVG_ANIMA.select(".xAxis")
  chart.select(".xAxis")
    
    .call(xAxis)
    .call(g => g.select(".domain").remove())
    .transition()
    .duration(200);

  // maybe switch to lollipop, with the circle being colored
  // slimmer side would possibly also help with matching Y-axis with
  
  //const bars = SVG_ANIMA.selectAll(".mybars").data(data, (d) => d.new_id);
  const bars = chart.selectAll(".mybars").data(data, (d) => d.uuid);

  bars.join("rect")
    .attr(
      "y", 
      (d) =>  Y_A(d.source)
    )
    .attr(
      "x", 
        0
    )
    // bandwith needs to be smaller
    // axis bands are on takes the bandwidth
    .attr("height", Y_A.bandwidth() - 10)
    .attr("width", 0)
    //.classed("barstor", true)
    .style("opacity", 0.4)
    .style("fill", function(d){ return color(d)})
    .transition()
    .duration(200)
    .delay(200)
    .ease(d3.easeCubicOut)
    .style("opacity", 1)

    .attr("width", (d, i) => {return X_A(d.cum_count)})
      //.remove();

  updateChart(data, X_A, Y_A);

  //const labels = SVG_ANIMA.selectAll('.text').data(data, (d) => d.new_id);
  const labels = chart.selectAll('.text').data(data, (d) => d.uuid);
    labels.join("text")
       .attr("x", X_A(0))
       // works now, hahaha
       // https://duckduckgo.com/?t=ffab&q=d3+position+text+in+the+middle+of+a+band&ia=web
       .attr("y", (d) => Y_A(d.source) + Y_A.bandwidth() / 2)
       .attr("dy", "0.35em")
       .attr("text-anchor", "middle")
       .text((d) => d.count)
       .style("opacity", 0)
    .transition()
    .duration(2000)
    .delay((d, i) => i * 200)
    .attr("x", (d, i) => {return X_A(d.cum_count) + 8})
    .style("fill", "purple")

    .style("opacity", 1)
    .transition()
      .duration(2000)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);

  //const title = SVG_ANIMA.selectAll('.chart_title').data(data, (d) => d.new_id);
  // need to set the text to the year and which chart it came from 
  const title = chart.selectAll('.chart_title').data(data, (d) => d.new_id);
    title.join("text")
       .attr("x", WIDTH / 3)
       //.attr("y", HEIGHT - MARGIN.top - 520)
       .attr("y",  900)
       .text((d) => d.release_year)
       .style("opacity", 0.4)
    .style("fill", "blue")
    .transition()
    .duration(1000)
    .style("opacity", 1)
    .transition()
      .duration(1200)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);
  
  /*
  const title = chart.selectAll('.chart_title').data(data, (d) => d.new_id);
    title.join("text")
       .attr("transform", "translate(" + WIDTH / 2 + "," + (HEIGHT + MARGIN.bottom / 2) + ")")
    .style("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", "black")
    .style("font-family", "sans-serif")
    .attr("dy", "1em")
       .text((d) => d.release_year.toUpperCase())
       .style("opacity", 0.4)
    .style("fill", "blue")
    .transition()
    .duration(1000)
    .style("opacity", 1)
    .transition()
      .duration(1200)
      .delay(200)
      .style("opacity", 0.0)
      .ease(d3.easeLinear);
  */

  // from https://github.com/datavizdad/d3barchartseries_prt2/blob/main/script.js

  // Usually you have a color scale in your chart already


  /*
  // Add one dot in the legend for each name.
  chart.selectAll("mydots")
    .data(srce)
    .enter()
    .append("circle")
      .attr("cx", WIDTH - MARGIN.right + 220)
      .attr("cy", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .attr("r", 7)
      .style("fill", function(d){ return color(d)});

  // Add one dot in the legend for each name.
  chart.selectAll("mylabels")
    .data(srce)
    .enter()
    .append("text")
      .attr("x", WIDTH - MARGIN.right + 230)
      .attr("y", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .style("fill", function(d){ return color(d)})
      .text(function(d){ return d})
      .attr("text-anchor", "left")
      .style("alignment-baseline", "middle")
    .exit()
    .transition()
        .duration(1200)
        .delay(200)
        .style("opacity", 0.0)
        .ease(d3.easeLinear)
        .remove();
  */

  // From this video: https://github.com/datavizdad/d3barchartseries_prt2/blob/main/script.js
  chart.append("text")
    .attr("transform", "translate(" + WIDTH / 2 + "," + (HEIGHT + MARGIN.bottom / 2) + ")")
    .style("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", "black")
    .style("font-family", "sans-serif")
    .attr("dy", "1em")
    .text("Total");
    
};


// can put the legend at the top, underneath the description?
// just need to draw circles for each chart
// just needed for sources, which do not change
// https://www.geeksforgeeks.org/css/how-to-set-bullet-colors-in-html-lists-using-only-css/
function legend_colors(chart){

   // Add one dot in the legend for each name.
  chart.selectAll("mydots")
    .data(srce)
    .enter()
    .append("circle")
      .attr("cx", WIDTH - MARGIN.right + 220)
      .attr("cy", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .attr("r", 7)
      .style("fill", function(d){ return color(d)});

  // Add one dot in the legend for each name.
  chart.selectAll("mylabels")
    .data(srce)
    .enter()
    .append("text")
      .attr("x", WIDTH - MARGIN.right + 230)
      .attr("y", function(d,i){ return 100 + i*25}) // 100 is where the first dot appears. 25 is the distance between dots
      .style("fill", function(d){ return color(d)})
      .text(function(d){ return d})
      .attr("text-anchor", "left")
      .style("alignment-baseline", "middle")
    .exit()
    .transition()
        .duration(1200)
        .delay(200)
        .style("opacity", 0.0)
        .ease(d3.easeLinear)
        .remove();
}

/*
function animatechart(file) {

  d3.json(file)
  .then( function (data) {
    barchart(data);
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });


};
*/
function make_solesvg() {

  const SOLE_SVG = d3.select("#testing_one_svg")
  .append("svg")
  //.attr("width", WIDTH_SVG )
  //.attr("width", '100%')
  .attr("id", "sole-svg")
  //.attr("height", HEIGHT_SVG )
  //.attr("height", '100%')
  //.classed("div_bar_chart", true)

  .attr("viewbox", `0 0 ${WIDTH_SVG} ${HEIGHT_SVG}`)
  .attr("preserveAspectRatio", "xMidYMid meet");

  return SOLE_SVG;
}


function removeIMGDIV() {
  const img = d3.select(".image-container");

  img.selectAll("*").remove();
}

function image_div(link, alt) {

  const img = d3.select(".image-container");

  img.selectAll("*").remove();

  img.append("img")
    .attr("id", "anime_four")
    .attr("max-width", "100%")
    .attr("height", "auto")
    //.style("object-fit", "cover")
    //https://css-tricks.com/almanac/properties/o/object-fit/
    .style("object-fit", "cover")
    .style("overflow-y", "hidden")
    .style("margin-left", "0px")
    .attr("src", link)
    .attr("alt", alt);

}


function image_solesvg(link, alt) {

  const SOLE_SVG = make_solesvg();

  SOLE_SVG.attr("id", "sole-svg-image")
  
  .attr("width", '650px')
  //.attr("width", '100%')
  //.attr("height", '100%');
  .attr("height", '650px');


  
  SOLE_SVG.append("image")
  .attr("id", "anime_four")
  .attr("max-width", "100%")
  .attr("max-height", "100%")
  .attr("min-height", "10%")
  .attr("min-width", "10%")
  //.attr("height", HEIGHT_SVG - 300)
  //.attr("height", "100%")
  .attr("x", "-150")
  .attr("y", "-50")
  .style("display", "flex")
  .style("flex-wrap", "wrap")
  .attr("alt", alt)
  //.style("object-fit", "scale-down")
  /*.attr("href", ANIME_FOUR)*/
  .attr("href", link)
  .attr("transform", 
        `translate(${MARGIN.left}, ${MARGIN.top})`);

}

function chart_solesvg_2010() {

  const SOLE_SVG = make_solesvg();
  SOLE_SVG.attr("width", '650px')
  .attr("height", '650px');

  const SOLE_2010_REL = SOLE_SVG
  .append("g")
    .attr("id", "sole-svg-2010-rel")
    .attr("class", "div_bar_chart")
    //.attr("width", WIDTH)
    .attr("max-width", "100%")
    //.attr("height", HEIGHT)
    .attr("height", "auto")

      .attr("transform", 
          `translate(${MARGIN.left}, ${MARGIN.top})`);
      return SOLE_2010_REL;

}

function chart_solesvg_2020() {
  const SOLE_SVG = make_solesvg();
  SOLE_SVG
  .attr("width", '650px')
  .attr("height", '650px');

  const SOLE_2020_REL = SOLE_SVG
  .append("g")
    .attr("id", "sole-svg-2020-rel")
    .classed("div_bar_chart", true)
    .classed("chart_add", true)

      .attr("transform", 
          `translate(${MARGIN.left}, ${MARGIN.top})`);
      return SOLE_2020_REL;

}

function chart_solesvg_score2020() {
  const SOLE_SVG = make_solesvg();
  SOLE_SVG
  .attr("width", '650px')
  .attr("height", '650px');

  const SOLE_2020_SCORE = SOLE_SVG
  .append("g")
    .attr("id", "sole-svg-2020-score")
    .classed("div_bar_chart", true)
    .classed("chart_add", true)

      .attr("transform", 
          `translate(${MARGIN.left}, ${MARGIN.top})`);
      return SOLE_2020_SCORE;

}

function chart_solesvg_score2010() {
  const SOLE_SVG = make_solesvg();
  SOLE_SVG
  .attr("width", '650px')
  .attr("height", '650px');

  const SOLE_2010_SCORE = SOLE_SVG
  .append("g")
    .attr("id", "sole-svg-2010-score")
    .classed("div_bar_chart", true)
    .classed("chart_add", true)

      .attr("transform", 
          `translate(${MARGIN.left}, ${MARGIN.top})`);
      return SOLE_2010_SCORE;

}

function chart_solesvg_growth() {
  const SOLE_SVG = make_solesvg();
  SOLE_SVG
  .attr("width", '650px')
  .attr("height", '650px');

  const SOLE_GROWTH = SOLE_SVG
  .append("g")
    .attr("id", "chart-growth")
    .classed("div_bar_chart", true)
    .classed("chart_add", true)

      .attr("transform", 
          `translate(${MARGIN.left}, ${MARGIN.top})`);
      return SOLE_GROWTH;

}


function animatechart_2010_solesvg() {

  //d3.json(YDEC)
  d3.json(DATA_2010_REL)
  .then( function (data) {
    //barchart2010(data, chart_solesvg_2010());
    drawRel_(data, chart_solesvg_2010(), 2019)
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });

};


function animatechart_2020_solesvg() {
/*
  d3.json(YDEC)
  .then( function (data) {
    barchart2020(data, chart_solesvg_2020());
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });

};
*/

d3.json(DATA_2020_REL)
  .then( function (data) {
    //barchart2010(data, chart_solesvg_2010());
    drawRel_(data, chart_solesvg_2020(), 2026)
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });

};

function animatechartScore_2020_solesvg() {

  //d3.json(YSCORE)
  d3.json(DATA_2020_SCORE)
  .then( function (data) {
    //barchartScore2020(data, chart_solesvg_score2020());
    drawScore_(data, chart_solesvg_score2020(), 2026);
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });
};

function animatechartScore_2010_solesvg() {

  //d3.json(YSCORE)
  d3.json(DATA_2010_SCORE)
  .then( function (data) {
    //barchartScore2010(data, chart_solesvg_score2010());
    drawScore_(data, chart_solesvg_score2020(), 2019);

  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });
};

function animatechart_growth_solesvg() {

  d3.json(DATA_GROWTH)
  .then( function (data) {
    drawGrowth(data, chart_solesvg_growth());
  }).catch(function (error) {
    console.log(`This is an error from animechart on getting the file or animating the chart: ${error}`)
  });
};







