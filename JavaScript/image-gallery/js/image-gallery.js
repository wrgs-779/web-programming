window.addEventListener('load', function(){

  // Here's the data that we'll use to populate the image gallery
  var images = [
    {path: "images/Desert.jpg", description:"A hot desert."},
    {path: "images/Jellyfish.jpg", description:"A cool jelly fish."},
    {path: "images/Koala.jpg", description:"A cute koala bear"},
    {path: "images/Lighthouse.jpg", description:"A lighthouse on the ocean"},
    {path: "images/Penguins.jpg", description:"Lots of penguins"},
    {path: "images/Tulips.jpg", description:"Some beautiful tulips"}
  ];


  // STEP 1
  // Get handles on the elements we need to work with
  const mainImg = document.getElementById("mainImg");
  const h3 = document.getElementById("caption");
  const btnPrev = document.getElementById("btnPrev")
  const btnNext = document.getElementById("btnNext");
    console.log(mainImg, h3, btnPrev, btnNext);

  let currentImg = 0;
  // STEP 2
  // Create a function to display an image object
  function showImg(imgObj){
    mainImg.src = imgObj.path;
    mainImg.alt = imgObj.description;
    h3.innerHTML = imgObj.description;
  };

  showImg(images[currentImg]);


  // STEP 3
  // add an event handler function to the 'next' button
  btnNext.addEventListener("click", function(){
    currentImg++;
    if(currentImg == images.length){
        currentImg = 0;
    }
    showImg(images[currentImg]);
  });

  
  // STEP 4
  // add an event handler function to the 'prev' button
  btnPrev.addEventListener("click", function(){
    currentImg--;
    if(currentImg < 0);
        currentImg = images.length - 1;
    showImg(images[currentImg]);
  });

  

});
