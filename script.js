(function(){
    // stamp scroll start
    const stampList = [
        "a19.png",
        "a24.gif",
        "a9.gif",
        "b19.gif",
        "b20.gif",
        "b22.jpg",
        "b38.gif",
        "b39.png",
        "b41.gif",
        "b46.gif",
        "b47.gif",
        "b50.gif",
        "b54.png",
        "b56.png",
        "b7.png",
        "c15.png",
        "c16.png",
        "c5.gif",
        "d11.gif",
        "d22.png",
        "d74.jpg",
        "e102.jpg",
        "e16.jpg",
        "e17.jpg",
        "e20.gif",
        "e32.gif",
        "e39.png",
        "e3.png",
        "e41.png",
        "e45.gif",
        "e48.png",
        "e71.png",
        "e72.gif",
        "e7.png",
        "e8.png",
        "e97.gif",
        "e99.png",
        "f32.png",
        "f65.png",
        "f8.png",
        "g11.gif",
        "g1.gif",
        "g5.gif",
        "h18.gif",
        "h3.png",
        "i2.gif",
        "j1.gif",
        "j6.png",
        "j8.png",
        "k10.gif"
    ];
    
    // step 1: divide stamp list by stampRowsAmount, segments should be rounded down with the final segment having more or less so everything is an even number, should be a 2d array
    let stampRowsAmount = 5;
    let stampRemainder = (stampList.length%stampRowsAmount);
    let stampRowLength = (Math.floor(stampList.length/stampRowsAmount));
    let stampRowsLengthArray = [0,];

    for(let i = 0; i<stampRowsAmount; i++){
        stampRowsLengthArray.push(stampRowLength+stampRowsLengthArray[i]);
    }
    stampRowsLengthArray[stampRowsLengthArray.length-1]+=stampRemainder;
    console.log(stampRowsLengthArray);

    // step 2: each list gets its own row on the thingamabob
    // 2.1: make function that:
    const makeStampDisplay = (stampRowsLengthArray, stampList) => {
        // 2.1.1: divides main stamp list into a 2d array with segments defined by the indexes in stampRowsLengthArray
        let arr2dTemp = [];
        for(i=1; i<stampRowsLengthArray.length; i++){
            arr2dTemp.push(stampList.slice(stampRowsLengthArray[i-1], stampRowsLengthArray[i]));
        }

        // 2.1.2: appends the opening html tags as appropriate
        let stampOutput = `<a href="https://adriansblinkiecollection.neocities.org/">`;
        
        // 2.1.3: uses each sub-array to generate html tags for the rows and stamps, with alternating rows going alternating directions
        for(i in arr2dTemp){
            let stampString = ``;
            for(j in arr2dTemp[i]){
                stampString+=(`<div class='stamp'><img src='resources/stamps/${arr2dTemp[i][j]}'></div>`);
            }
            stampOutput+=(`<div class="row"><div class="col-12 py-2"><div class="carousel"><div class="stampScroll${i%2}">${stampString}</div><div aria-hidden class="stampScroll${i%2}">${stampString}</div></div></div></div>`);
        }

        // 2.1.4: returns the element to be inserted into the page
        return(stampOutput+="</a>");

    }
    document.getElementById("stampZone").innerHTML=(makeStampDisplay(stampRowsLengthArray,stampList));
    
    // stamp scroll list end

    // generate buttons
    // step 1: create an array of objects with fields text and link
    let sidebarButtonArr = [
        {
            text: "button 1",
            link: "/",
        },
    ]
    // step 2: for each object in the button array, generate appropriate html
    let sidebarButtonInsert="";
    for(i in sidebarButtonArr){
        sidebarButtonInsert+=`<a href=${sidebarButtonArr[i].link}>
                        <div class="row pb-1">
                            <div class="col-12 sidebarButton bg-darkPink">
                                <p class="text-center pt-3 text-dark">${sidebarButtonArr[i].text}</p>
                            </div>
                        </div>
                    </a>`
    }
    document.getElementById("sidebarButtonZone").innerHTML=sidebarButtonInsert;

    async function fetchPosts() {
        try {
            const response = await fetch('https://neocitiesapi.vercel.app/posts');
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching posts:', error);
            return [];
        }
    }
    
    function makePosts(posts) {
        const container = document.getElementById('postZone');
        container.innerHTML = '';
        
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }

        for (const post of posts) {
            container.innerHTML += `
                <div class="row">
                    <div class="rounded-4 px-5 pt-4 pb-3 bg-darkPink mb-3">
                        <div class="row align-items-center">
                            <div class="col-8">
                                <h3 class="postHeader">${post.title}</h3>
                            </div>
                            <div class="col-4 text-end">
                                <button type="button" class="btn btn-pink rounded-4">${post.tag.name}</button>
                            </div>
                        </div>
                        <p><small>${formatDate(post.createdAt)}</small></p>
                        <p>${post.body}</p>
                    </div>
                </div>
            `;
        }
    }

    document.addEventListener('DOMContentLoaded', async () => {
        const posts = await fetchPosts();
        makePosts(posts);
    });
    
})()

