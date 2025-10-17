class Twitt {

    constructor(){
        this._twitt = null;
        this._likeTwitt = null;
    }

    getTwitt(){

        if(this._twitt === null){

            try{
                const storedTwitt = localStorage.getItem('twitt');
                this._twitt = storedTwitt ? JSON.parse(storedTwitt) : [];
            }
            catch(error){
                return this._twitt = []
            }
        }

        return this._twitt;
    }

    saveTwitt(dataTwitt){

        const {twittContent, twittFeeling} = dataTwitt;

        if(typeof twittContent !== 'string' || twittContent.trim() === ''){
            return {
                success : false,
                error : 'Content cannot be empty!'
            };
        }
        if(typeof twittFeeling !== 'string' || twittFeeling.trim() === ''){
            return {
                success : false,
                error : 'emoji please fill in!'
            };
        }

        const newTwitt = {
            id : Date.now(),
            active : true,
            ...dataTwitt
        }

        const twitt = this.getTwitt();
        twitt.push(newTwitt);

        try{
            localStorage.setItem('twitt', JSON.stringify(twitt));
            return {
                success : true
            }
        }
        catch(error){
            return {
                success : false
            }
        }
    }

    userHasLikedTwitt(twittId, userId){

        const likeTwitt = this.getLikeTwitt();
        return likeTwitt.some(twitt => twitt.twittId === twittId && twitt.userId === userId);
    }

    getLikeTwitt(){

        if(this._likeTwitt === null){

            try{
                const storedLikeTwitt = localStorage.getItem('like');
                this._likeTwitt = storedLikeTwitt ? JSON.parse(storedLikeTwitt) : [];
            }
            catch(error){
                return this._likeTwitt = [];
            }
        }

        return this._likeTwitt;
    }

    likeTwitt(dataLikeTwitt){

        const {twittId, userId} = dataLikeTwitt;

        if(this.userHasLikedTwitt(twittId, userId)){
            return {
                success : false,
                error : 'Anda tidak bisa memberikan like pada tweet yang sama'
            };
        }

        const newLikeTwitt = {
            id : Date.now(),
            ...dataLikeTwitt
        }

        const likeTwitt = this.getLikeTwitt();
        likeTwitt.push(newLikeTwitt);

        try{
            localStorage.setItem('like', JSON.stringify(likeTwitt));
            return {
                success : true
            }
        }
        catch(error){
            return {
                success : false
            }
        }
    }

    deleteTwitt(twittId){

        const index = this.getTwitt().findIndex(twitt => twitt.id === twittId);

        if(index !== -1){

            this._twitt.splice(index, 1);

            try{
                localStorage.setItem('twitt', JSON.stringify(this._twitt));
                return {
                    success : true
                }
            }   
            catch(error){
                return {
                    success : false,
                    error : 'twitt tidak ditemukan'
                };
            }
        }
    }
}