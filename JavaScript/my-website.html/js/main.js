window.addEventListener("load", function(){
    
    
    const images = [
        {path: "images/browser icon.webp", description:"Hero and Castle"},
        {path: "images/IMG_2007.jpeg", description:"Couple close up shot."},
        {path: "images/IMG_2589.jpeg", description:"Couple full pane shot at themed festival"},
        {path: "images/IMG_2671.jpeg", description:"Sleeping cat"},
    ];

    const mainImg = document.getElementById("mainImg");
    const h3 = document.getElementById("caption");
    const btnPrev = document.getElementById("btnPrev")
    const btnNext = document.getElementById("btnNext");
        console.log(mainImg, h3, btnPrev, btnNext);

    let currentImg = 0;

    function showImg(imgObj){
        mainImg.src = imgObj.path;
        mainImg.alt = imgObj.description;
        h3.innerHTML = imgObj.description;
  };

    showImg(images[currentImg]);
    
    btnNext.addEventListener("click", function(){
        currentImg++;
        if(currentImg == images.length){
            currentImg = 0;
        }
        showImg(images[currentImg]);
  });

     btnPrev.addEventListener("click", function(){
        currentImg--;
        if(currentImg < 0);
            currentImg = images.length - 1;
        showImg(images[currentImg]);
  });
	
	const menuButton = document.getElementById("menu-button");
	const navBar = document.getElementById("main-nav");
	
	menuButton.addEventListener("click", function(){
		if(navBar.classList.contains("open")){
			navBar.classList.remove("open");
		}else{
			navBar.classList.add("open");
		}
	});

});