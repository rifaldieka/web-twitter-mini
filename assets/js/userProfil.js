document.addEventListener('DOMContentLoaded', () => {

    const usernameLoggedIn = localStorage.getItem('usernameLoggedIn');
    const profilView = localStorage.getItem('profilView');

    const ownerPhoto = document.getElementById('ownerPhoto');
    const twittWrapper = document.getElementById('twittsWrapper');
    const userProfileName = document.getElementById('userProfileName');
    const userProfileUsername = document.getElementById('userProfileUsername');


    const twittManager = new Twitt();

    const userManager = new User();

    const twittUser = userManager.getUsers();

    const userProfilView = twittUser.find(user => user.name.toLowerCase() === profilView.toLowerCase());
    ownerPhoto.src = userProfilView.avatar;
    userProfileName.textContent = userProfilView.name;
    userProfileName.textContent = userProfilView.name;
    userProfileUsername.textContent = '@' +userProfilView.name;
    

    const existingTwitt = twittManager.getTwitt();

    const existingLikeTwitt = twittManager.getLikeTwitt();

    const userProfilTwitt = existingTwitt.filter(twitt => twitt.twittUsernameOwner === profilView);

    function showAlltwitt (twitt = userProfilTwitt){

        if(twitt.length === 0){
                twittWrapper.innerHTML = 'Belum ada twitt yang tersedia'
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

                    event.preventDefault();``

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
                            showAlltwitt(twittManager.getTwitt().filter(twitt => twitt.twittUsernameOwner === profilView));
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