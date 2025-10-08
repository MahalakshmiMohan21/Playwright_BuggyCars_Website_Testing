exports.RegisterPage=class RegisterPage{
    constructor(page){
        this.page=page;
        this.login_Input=page.getByLabel('Login');
        this.firstname_Input= page.getByRole('textbox', { name: 'First Name' });
        this.lastname_Input=page.getByRole('textbox', { name: 'Last Name' });
        this.password_Input=page.getByRole('textbox', { name: 'Password', exact: true });
        this.conform_PSW_Input=page.getByRole('textbox', { name: 'Confirm Password' });
        this.register_button= page.getByRole('button', { name: 'Register' });

    }
    async goto_Register(){
        await this.page.goto('https://buggy.justtestit.org/');
        await this.page.getByRole('link', { name: 'Register' }).click();
    }
    async register(login,firstname,lastname,password,confirm_pass){
        await this.login_Input.fill(login);
        await this.firstname_Input.fill(firstname);
        await this.lastname_Input.fill(lastname);
        await this.password_Input.fill(password);
        await this.conform_PSW_Input.fill(confirm_pass);
       
    }
    async submit_register(){

         await this.register_button.click();
    }
}