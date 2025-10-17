document.addEventListener('DOMContentLoaded', () => {

    const usernameLoggedIn = localStorage.getItem('usernameLoggedIn');

    const twittForm = document.getElementById('twittForm');
    const ownerPhoto = document.getElementById('ownerPhoto');
    const twittContent = document.getElementById('twittContent');
    const twittWrapper = document.getElementById('twittsWrapper');
    const instantFeedback = document.getElementById('instantFeedback');

    instantFeedback.style.display = 'none';

    let selectedFeeling = null;

    const itemFeeling = document.querySelectorAll('.item-feeling');

    itemFeeling.forEach(item => {

        item.addEventListener('click', () => {

            selectedFeeling = item.getAttribute('data-feeling');

            itemFeeling.forEach(i => i.classList.remove('border-[#1880e8]'));
            item.classList.add('border-[#1880e8]');
        })
    })

    const twittManager = new Twitt();

    const userManager = new User();

    const twittUser = userManager.getUsers();

    const ownerLoggedIn = twittUser.find(user => user.name.toLowerCase() === usernameLoggedIn.toLowerCase());
    ownerPhoto.src = ownerLoggedIn.avatar
    
    twittForm.addEventListener('submit', (event) => {

        event.preventDefault();

        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() +1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');

        const dataTwitt = {
            twittContent : twittContent.value,
            twittUsernameOwner : usernameLoggedIn,
            twittFeeling: selectedFeeling,
            twittCreatedAt : `${year}-${month}-${day}`
        }

        const result = twittManager.saveTwitt(dataTwitt)

        if(result.success) {
            twittContent.value = '';
            selectedFeeling = null;
            itemFeeling.forEach(item => item.classList.remove('border-[#1880e8]'));
            showAlltwitt(twittManager.getTwitt());
        }else{
            instantFeedback.style.display = 'flex';
            instantFeedback.textContent = result.error;
        }
    })

    const existingTwitt = twittManager.getTwitt();

    const existingLikeTwitt = twittManager.getLikeTwitt();

    function showAlltwitt (twitt = existingTwitt){

        if(twitt.length === 0){
                console.log('Tidak ada twitt yang tersedia');
        }else{
            console.log('data twitt tersedia dan siap ditampilkan')

            twittWrapper.innerHTML = '';

            twitt.sort((a,b) => b.id - a.id);

            twitt.forEach(twitts => {

                const ownerTwitt = twittUser.find(user => user.name.toLowerCase() === twitts.twittUsernameOwner.toLowerCase());

                const getLikeTwittAll = existingLikeTwitt.filter(likeTwitt => likeTwitt.twittId === twitts.id);
                const hitungJmlhLike = getLikeTwittAll.length;
                const hasLike = twittManager.userHasLikedTwitt(twitts.id, usernameLoggedIn);

                const itemTwitt = document.createElement('div');
                itemTwitt.className = 'bg-primary p-4 border-b-2 border-line';
                itemTwitt.id = `twitt${twitts.id}`;
                itemTwitt.innerHTML = 
                                        `
                                            <div class="flex items-center justify-between">
                                                <div class="flex items-center justify-start">
                                                    <img id="profilView-${ownerTwitt.name}" src="${ownerTwitt.avatar}" alt="search" srcset=""
                                                        class="object-cover w-[46px] h-[46px] rounded-full">
                                                    <div class="pl-2">
                                                        <div class="flex gap-1">
                                                            <p class="text-base font-bold inline-block">${ownerTwitt.name}<img src="assets/verify.png"
                                                                    alt="" srcset="" class="inline w-5 h-5 rounded-full"> </p>
                                                        </div>
                                                        <p class="text-username text-sm">${twitts.twittUsernameOwner} • ${twitts.twittCreatedAt}</p>
                                                    </div>
                                                </div>
                                                <div
                                                    class="flex justify-center items-center rounded-full px-3 py-1.5 border-line border-2 gap-1.5">
                                                    <p class="text-sm font-semibold">${twitts.twittFeeling}</p>
                                                </div>
                                            </div>

                                            <p class="pl-[55px] py-2.5 leading-7 text-base">
                                                ${twitts.twittContent}
                                            </p>

                                            <div class="flex justify-between items-center pl-[55px] w-[484px]">
                                                <div class="flex justify-center items-center gap-2.5 pr-[250px]">
                                                    <a id="likeTwitt-${twitts.id}" href="#" class="cursor flex justify-start items-center w-[93px] gap-1.5">
                                                        <img class="like-icon" src="assets/${hasLike ? `heart-fill.svg` : `heart.svg`}"alt="heart">
                                                        <p id="jmlhLike" class="text-sm font-normal text-like">${hitungJmlhLike} Like
                                                        </p>
                                                    </a>
                                                    ${twitts.twittUsernameOwner === usernameLoggedIn ?
                                                    `<a id="deleteTwitt-${twitts.id}" href="#" class="cursor flex justify-start items-center w-[93px] gap-1.5">
                                                        <img src="assets/trash.svg" alt="heart">
                                                        <p class="text-sm font-normal text-username">Delete</p>
                                                    </a>`
                                                    :
                                                    `<a href="#" class="flex justify-start items-center w-[93px] gap-1.5">
                                                        <img src="assets/warning-2.svg">
                                                        <p class="text-sm font-normal text-username">Report</p>
                                                    </a>`
                                                    }
                                                </div>
                                            </div>
                                        `

                twittWrapper.appendChild(itemTwitt);

                itemTwitt.querySelector(`#profilView-${ownerTwitt.name}`).addEventListener('click', function(event){

                    event.preventDefault();

                    localStorage.setItem('profilView', `${ownerTwitt.name}`);

                    return window.location.href = '../profile.html';
                })


                const jumlahLike = itemTwitt.querySelector('#jmlhLike');
                const iconLove = itemTwitt.querySelector('.like-icon');

                itemTwitt.querySelector(`#likeTwitt-${twitts.id}`).addEventListener('click', function(event) {

                    event.preventDefault();

                    const dataLikeTwitt = {
                        twittId : twitts.id,
                        userId : usernameLoggedIn
                    }

                    const result = twittManager.likeTwitt(dataLikeTwitt);

                    if(result.success){

                        let currentLiked = parseInt(jumlahLike.textContent) || 0;

                        jumlahLike.textContent = currentLiked +1 +' ' +'like';

                        iconLove.src = 'assets/heart-fill.svg';

                    }else{
                        instantFeedback.style.display = 'flex';
                        instantFeedback.textContent = result.error;
                    }
                })

                const deleteTwitt = itemTwitt.querySelector(`#deleteTwitt-${twitts.id}`)

                if(deleteTwitt){

                    deleteTwitt.addEventListener('click', function(event){

                        event.preventDefault();

                        const result = twittManager.deleteTwitt(twitts.id);

                        if(result.success){
                            showAlltwitt(twittManager.getTwitt());
                        }else{
                            instantFeedback.style.display = 'flex';
                            instantFeedback.textContent = result.error;
                        }
                    })
                }
            })
        }
    }

    showAlltwitt();

})