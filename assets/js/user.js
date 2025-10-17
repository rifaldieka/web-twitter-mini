class User{

    constructor(){
        this._users = null;
    }

    getUsers(){
        if(this._users === null){

            try{
                const storedUser = localStorage.getItem('user');
                this._users = storedUser ? JSON.parse(storedUser) : [];
            }
            catch(error){
                this._users = [];
            }
        }

        return this._users;
    }

    saveUser(userData){

        const {nama, name, avatar, password} = userData;

        if(typeof nama !== 'string' || nama.trim() === ''){
            return {
                success : false,
                error : 'name cannot be empty!'
            }
        }
        if(typeof name !== 'string' || name.trim() === ''){
            return {
                success : false,
                error : 'username cannot be empty!'
            }
        }
        if(typeof avatar !== 'string' || avatar.trim() === ''){
            return {
                success : false,
                error : 'avatar cannot be empty!'
            }
        }
        if(typeof password !== 'string' || password.trim() === ''){
            return {
                success : false,
                error : 'password cannot be empty!'
            }
        }

        if(name.length > 10) {
            return {
                success : false,
                error : 'username cannot be more than 8 characters'
            }
        }

        if(password.length < 5) {
            return {
                success : false,
                error : 'password must be at least 8 characters'
            }
        }

        const newUser = {
            id: Date.now(),
            active: true,
            ...userData
        };

        const users = this.getUsers();
        users.push(newUser);

        try{
            localStorage.setItem('user', JSON.stringify(users));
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

    userSigIn(userData){
        
        const { name, password} = userData;

        if(typeof name !== 'string' || name.trim() === ''){
            return {
                success : false,
                error : 'username cannot be empty!'
            }
        }

        if(typeof password !== 'string' || password.trim() === ''){
            return {
                success : false,
                error : 'password cannot be empty!'
            }
        }

        const userExists = this.getUsers().some(user => user.name.toLowerCase() === name.toLowerCase() && user.password === password)

        if(userExists){
            return {
                success : true
            }
        }else{
            return{
                success : false,
                error : 'Incorrect username and password!'
            }
        }
    }
}