exports.LoginPage=class LoginPage{
    constructor(page){
        this.page=page;
        this.login_Input=page.getByPlaceholder('Login');

        this.password_Input=page.locator('input[name="password"]');
        this.login_button= page.getByRole('button', { name: 'Login' });
       

    }
    async goto(){
        await this.page.goto('https://buggy.justtestit.org/');
        
    }
    async login(login,password){
       
        await this.login_Input.fill(login);
       
        await this.password_Input.fill(password);
       
        
    }
    async submit_login(){
        await this.login_button.click();
    }
}