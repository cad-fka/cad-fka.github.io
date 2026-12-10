// using d3 for convenience
const main = d3.select("main");
const scrolly = main.select("#scrolly");
//const scrolly = d3.select("main");
const figure = scrolly.select("figure");
const article = scrolly.select("article");
const step = article.selectAll(".step");
let caption = figure.select(".chart-title-item");

console.log(caption);

//console.log(`caption.for is ${caption.dataset.for}`);

// initialize the scrollama
const scroller = scrollama();

// generic window resize listener event
function handleResize() {
    // 1. update height of step elements
    const stepH = Math.floor(window.innerHeight * 0.75);
    step.style("height", stepH + "px");
    step.style("width", "250px")

    const figureHeight = window.innerHeight / 2;
    const figureMarginTop = (window.innerHeight - figureHeight) / 2;
    
    figure
        .style("height", figureHeight + "px")
        .style("top", figureMarginTop + "px");

    // 3. tell scrollama to update new element dimensions

    const breakpoint = '(max-width: 48rem)';
    const enhanced = window.matchMedia(breakpoint).matches;

    if (enhanced) {
        figure
        .style("height", "100px")
        .style("top", "100px");

        CONFIG['sizing']['width'] = 350;
        CONFIG['sizing']['height'] = 320;
        CONFIG['sizing']['margin']= { top: 20, right: 15, bottom: 45, left: 40 };

      
    };



    console.log(enhanced);
    scroller.resize();
}

// scrollama event handlers

//let toolTipState = 'title';

/*
scrollama magic happens here:
- based on the index, trigger a certiain function from d3-animations.js
- sometimes only fire an event when going down or up in the story
*/ 
function handleStepEnter(response) {
    
    console.log(response);
    // response = { element, direction, index }
    let currentIndex = response.index;
    let currentDirection = response.direction;
    
    // add color to current step only
    step.classed("is-active", function(d, i) {
        console.log(i);
        return i === currentIndex;
    });

    caption.classed("is-active", function(d, i) {
        console.log(`chart-title-item at ${i}; This is the caption`);
        
    });



    // update graphic based on step
    switch(currentIndex){
        case 0:
            //toolTipState = 'title';

            console.log("at case 0, which should be step 1?");
            //dotColorGrey();
            //anime_im;

            // should hide the chart if going up
            // image is okay though?

            //showAnimeCover();
            showCaptionWN(CAPTION_WN);
            removeSoleSVGIMG();
            //showWNimage(WN_PLATFORM, ALT_PLATFORM);
            image_div(WN_PLATFORM, ALT_PLATFORM);



            //hideBarChart();
            hideBarChart2010Rel();

            StickOutline();

            updateProgress(response.index);

            remove2010rel();

            




            if(currentDirection === 'up'){
                 console.log("up");
                //animecover();
                //showAnimeCover();

                unstickOutline();
                hideBarChart2010Rel();

                removeSoleSVG();
                //removeSoleSVGIMG();

                //showWNimage();



                
            }else {
                //hideAnimeCover();
                //showBarChart();
                //animatechart_2010();
                //showBarChart2010Rel();


            }
            break;
        case 1:
            //toolTipState = 'title score';

            // instead of animecover, could have the bar chart already started on 2010, 
            // and then animated for the other 9 years. Similar pattern for 2020 to speed things up?
            // or just not to have an empty figure?

            //animatechart_2010();


            //hideAnimeCover();
            //showBarChart2010Rel();
            //animatechart_2010();
            //hideBarChart2010Score(); 

            //showRel2010();
            hideCaptionWN();
            showCaptionWN(CAPTION_WN_EX);



            //hideWNimage();

            removeSoleSVG();
            //showCaptionWN(CAPTION_WN);
            //removeSoleSVGIMG();
            //showWNimage(WN_REZERO, ALT_REZERO);
            removeIMGDIV();
            image_div(WN_REZERO, ALT_REZERO);
            

            //removeIMG();

            //animatechart_2010_solesvg(); 


            if(currentDirection === 'up'){
                //showAnimeCover();
                //hideBarChart2010Rel();
                

                remove2010rel();

                showCaptionWN(CAPTION_WN_EX);
                showWNimage();
                removeSoleSVG();
                //removeSoleSVGIMG();





            }else {
                hideAnimeCover();
                
            }

            break;
        case 2:
            //toolTipState = 'title score magnitude';

            //hideChart();

            //hideBarChart2010Rel();

            //showBarChart2010Score(); 
            //hideBarChart2010Score(); 

            //showBarChart2020Score();
            //animatechartScore_2010();
            //hideRel2010();
            hideCaptionWN();
            showCaptionWN(CAPTION_WN_PIPE);

            //removeSoleSVG();

            //removeSoleSVGIMG();
            //showWNimage(WN_MEME, ALT_MEME);

            removeIMGDIV();
            image_div(WN_MEME, ALT_MEME);

            //removeSoleSVG();

            

            //animatechartScore_2010_solesvg();
            
            //removeG();

            



            
            if(currentDirection === 'up'){
                //showAnimeCover();
                //hideBarChart();
                //showBarChart2010Rel();
                //animatechart_2010();
                //hideBarChart2020Rel();
                hideBarChart2010Score(); 
                showBarChart2010Rel();
                removeSoleSVG();

                //animatechart_2010();
                //removeG();




                console.log("going up from case 2, whichs hould be step 3");
                console.log("this is for top 10 rankings");

            }else {
                hideBarChart2010Rel();

                //hideAnimeCover();
                //showBarChart();
                //animatechart_2010();
                //showBarChart2020Rel();
                //animatechart_2020();
            }

            break;
        case 3:

            //hideBarChart2020Rel();
            //hideBarChart2020Rel();

            //hideBarChart2020Score();
            //hideBarChart2010Score();
            //showBarChart2020Rel(); 
            //animatechart_2020();
            //remove2010scr();

            hideCaptionWN();
            showCaptionWN(CAPTION_WN_ADAP);

            //removeSoleSVG();

            //removeSoleSVGIMG();
            //showWNimage(ANIME_SIX, ALT_ANIME);

            removeIMGDIV();
            image_div(ANIME_SIX, ALT_ANIME);





            


            if(currentDirection === 'up'){
                //animatechart_2020();

                console.log("going up from case 3, whichs hould be step 4");
                //hideBarChart2020Rel();
                //showBarChart2010ScoreRel(); 
                //remove2020scr();
                removeSoleSVG();




                

                
            } else {
                console.log("going down from case 3, which should be step 4");
                //showBarChart2020Score();
                //animatechart_2020_solesvg();
            

                //animatechart_2020();
            }
            break;
        case 4:

            

        

            //showBarChart2020Score();
            //animatechartScore_2020();
            hideCaptionWN();
            showCaptionWN(CAPTION_REL_2010);

            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVGIMG();
            removeIMGDIV();

            animatechart_2010_solesvg();




        
            // also need a kill switch for the animate/draw chart
            // can do with a boolean?
            //hideBarChart2020Rel();
            console.log("this is case 4, is this 2020 releases?");

            
            if(currentDirection === 'up'){
                //animatechart_2010();
                //showBarChart2020Rel();
                //hideBarChart2020Score();
                //remove2020scr();
                //removeOtherScore2020();
                removeSoleSVG();



                //showBarChart2010Score();

                //animatechart_2020();
                //showBarChart2020Rel();
                //showBarChart2010Rel();
                console.log("going up from case 4, which should be step 5");




            }else {
                hideAnimeCover();
                //showBarChart2020Rel();
                //animatechart_2020();
                console.log("going down from case 4, which should be step 5");
                //animatechartScore_2020_solesvg();


            }
            break;
            
         
        case 5:

            //hideBarChart2020Rel();

            //showBarChart2020Score();
            //animatechartScore_2020();
            //remove2020rel();
            //animatechartScore_2020_solesvg();
            //animatechartScore_2020_solesvg();
            hideCaptionWN();
            showCaptionWN(CAPTION_SCORE_2010);

            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVG();

            animatechartScore_2010_solesvg();



            
            
            if(currentDirection === 'up'){
                console.log("going up from case 5, whichs hould be step 6");
                //showBarChart2020Rel();
                hideBarChart2020Score();


                
            }else{
                console.log("case 5 else");
            

            }
            break;
        case 6:

            //hideBarChart2020Rel();

            //showBarChart2020Score();
            //animatechartScore_2020();
            //remove2020rel();
            //animatechartScore_2020_solesvg();
            //animatechartScore_2020_solesvg();
            hideCaptionWN();
            showCaptionWN(CAPTION_REL_2020);
            removeSoleSVG();


            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVGIMG();
            animatechart_2020_solesvg();



            
            
            if(currentDirection === 'up'){
                console.log("going up from case 5, whichs hould be step 6");
                //showBarChart2020Rel();
                hideBarChart2020Score();


                
            }else{
                console.log("case 5 else");
            

            }
            break;
        
        case 7:

            //hideBarChart2020Rel();

            //showBarChart2020Score();
            //animatechartScore_2020();
            //remove2020rel();
            //animatechartScore_2020_solesvg();
            //animatechartScore_2020_solesvg();
            hideCaptionWN();
            showCaptionWN(CAPTION_SCORE_2020);
            removeSoleSVG();


            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVGIMG();
            animatechartScore_2020_solesvg();



            
            
            if(currentDirection === 'up'){
                console.log("going up from case 5, whichs hould be step 6");
                //showBarChart2020Rel();
                hideBarChart2020Score();


                
            }else{
                console.log("case 5 else");
            

            }
            break;
        
        case 8:

            //hideBarChart2020Rel();

            //showBarChart2020Score();
            //animatechartScore_2020();
            //remove2020rel();
            //animatechartScore_2020_solesvg();
            //animatechartScore_2020_solesvg();
            hideCaptionWN();
            showCaptionWN(CAPTION_GROWTH);
            removeSoleSVG();


            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVGIMG();
            animatechart_growth_solesvg();
            //animatechartScore_2020_solesvg();



            
            
            if(currentDirection === 'up'){
                console.log("going up from case 5, whichs hould be step 6");
                //showBarChart2020Rel();
                hideBarChart2020Score();


                
            }else{
                console.log("case 5 else");
            

            }
            break;
        case 9:

            //hideBarChart2020Rel();

            //showBarChart2020Score();
            //animatechartScore_2020();
            //remove2020rel();
            //animatechartScore_2020_solesvg();
            //animatechartScore_2020_solesvg();
            hideCaptionWN();
            showCaptionWN(CAPTION_END);
            removeSoleSVG();


            //remove2020rel();
            //removeOtherScore2020();
            removeSoleSVGIMG();
            //animatechartScore_2020_solesvg();



            
            
            if(currentDirection === 'up'){
                console.log("going up from case 5, whichs hould be step 6");
                //showBarChart2020Rel();
                hideBarChart2020Score();


                
            }else{
                console.log("case 5 else");
            

            }
            break;
        
    
        default:
                //hideBarChart2020Score();
            removeSoleSVG();
            removeSoleSVGIMG();


            break;
    }

}

function handleStepExit(response) {
    // response = { element, direction, index }
    console.log("exited from a step", response);
    // remove active flag from current step
    response.element.classList.remove("is-active");
}
function setupStickyfill() {
    d3.selectAll(".sticky").each(function() {
        Stickyfill.add(this);
    });
}

function init() {
    setupStickyfill();

    // 1. force a resize on load to ensure proper dimensions are sent to scrollama
    handleResize();

    // 2. setup the scroller passing options
    // 		this will also initialize trigger observations
    // 3. bind scrollama event handlers (this can be chained like below)
    scroller
        .setup({
            step: "#scrolly article .step",
            offset: 0.5,
            //offset: 2.0,
            debug: false
        })
        .onStepEnter(handleStepEnter)
        .onStepExit(handleStepExit);

    // setup resize event
    window.addEventListener("resize", handleResize);
}

// kick things off
init();
