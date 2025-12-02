class DataFetcher {

    constructor(num = 20,) {
        this.num = num;
        this.offset = 0;
        this.ygoProDeckUrl = 'https://db.ygoprodeck.com/api/v7/cardinfo.php?num=' + this.num + '&offset=' + this.offset;
    }




    getData() {

        // const pokemonUrl = 'https://pokeapi.co/api/v2/pokemon?offset=' + this.offset + 'limit=' + this.limit;

        return fetch(this.ygoProDeckUrl)
            .then(resp => resp.json())
            .then(result => this.prepareData(result))
            .catch(err => console.log(err));
    }

    prepareData(fetchedData) {

        this.nextPageUrl = fetchedData.meta.next_page;
        this.previousPageUrl = fetchedData.meta.previous_page;
        return fetchedData.data;

    }

    previousPage() {
        if (this.previousPageUrl) {

            this.ygoProDeckUrl = this.previousPageUrl;
            return this.getData();

//             // return fetch(this.previousPageUrl)
//             //     .then(resp => resp.json())
//             //     .then(result => this.prepareData(result))
//             //     .catch(err => console.log(err));



         }

   }

   nextPage() {
        if (this.nextPageUrl) {
            this.ygoProDeckUrl = this.nextPageUrl;
            return this.getData();


//             // return fetch(this.nextPageUrl)
//             //         .then(resp => resp.json())
//             //         .then(result => this.prepareData(result))
//             //         .catch(err => console.log(err));

//         }
//     }


 }
}

}
    
         