console.log('hi there')

const fetcher = new DataFetcher();

fetcher.getData().then(displayYugiho);

 function displayYugiho (yugihoArray){

    const container = document.getElementById('yugiho-container');
    container.innerHTML = '';

    for(const cart of yugihoArray){

const yugiohName = document.createElement('p');
        yugiohName.appendChild(document.createTextNode(cart.name));
        container.appendChild(yugiohName);

        const yugiohType = document.createElement('p');
        yugiohType.appendChild(document.createTextNode("Type: " + cart.type));
        container.appendChild(yugiohType);

        const yugiohDesc = document.createElement('p');
        yugiohDesc.appendChild(document.createTextNode("Description: " + cart.desc));
        container.appendChild(yugiohDesc);

        const yugiohPric = document.createElement('p');
        yugiohPric.appendChild(document.createTextNode("Price: " + cart.card_prices[0].cardmarket_price));
        container.appendChild(yugiohPric);

        const yugiohImg = document.createElement('img');
        yugiohImg.src = cart.card_images[0].image_url_small;
        container.appendChild(yugiohImg);



    }



}


 const previousButton = document.getElementById('previous-btn');

 previousButton.addEventListener('click', previousButtonclicked);

 function previousButtonclicked(){
    fetcher.previousPage().then(displayYugiho);
 }

 const nextButton = document.getElementById('next-btn');

 nextButton.addEventListener('click', nextButtonclicked);

 function nextButtonclicked(){
    fetcher.nextPage().then(displayYugiho);
 }
