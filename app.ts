/*var a  = 10;
var b = 20;
function abc(){
    console.log(b)
}
abc();
*/

// about Tuple
/*
let arr: [string , number] = ["Tarun" , 12];
*/

//Enumaration
/*
enum ADMIN {
    ADMIN = "admin", 
    USER = "users", 
    DIRECTOR = "director", 
    SUPER_ADMIN = "super_admin"
}
*/

//About Any -> mean we can give any value if we can not define any data type
/*
let a: number;
a=12;
a="Tarun";
*/

//About Unknown -> unknown ki help se hm condition put kr sak the ha chaye hmne variable ki values kisi me number or string kyu na rakhi ho
/*
let a : unknown;
a = 12;
a = "Tarun";
if( typeof a == "string")
a.toUpperCase();
*/

// About Void -> isme agr hm return nai kr rahe ki hm konsa data type used kr rahe ha to hm vaha pr void likh the ha
/*
function abc() : void{ /*isme hamen return nai kiya ha to hame void likha ha taki error na aye*/
/*
    console.log("Heyy!");
}

function xyz() : number{
    return 22;
}
*/

//About Never -> isme agr hamne koi bhi function banaya ha jo ki hm cha the ha vo future me na chale to hm usme Never likh sak the ha to us function ki sari property disable ho jayangii
/*function abc(): never {
  while (true) {}
}
abc();
console.log("Hello");
*/

/*Inference -> iska mean hota ha ki jb data type :(colon) lag
 ne ka bad kud se judge kr tha ha ki iska type kya ha use hm Inferance kha tha ha 
*/

/*Annotations -> iska mean hota ha ki jb hm let a : number | string | bollean ; agr ye sab 
condition ha to use hm Annotation kha the ha */

// Interfracne
/*
interface User {
  name: string;
  age: number;
  gender: string;
  phoneNo?: number /*optional hoga doge to bhi chalega nai doge to bhi chalge */ /*}

function abcd(obj: User) {}
abcd({ name: "Tarun", age: 22, gender: "Male" });

// Recap kr tha ha ak br -> kuch bhi declare kr ne se pahle hme kisi bhi object ka interface bana na padtha ha
/*
interface Userdata{
    name : string; 
    age : number;
    gender : string;
    phoneNumber? : number;//(optional ha)
}

function data (obj : Userdata){
    
}
data({name : "Tarun Kumar" , age : 22 , gender : "Male"})
*/

/*---------------------------------------------------------*/
//Extending interfaces
/*
interface Userdata{
    name : string;
    age : number;
    phoneNumber : number;
    gender? : string;
}

interface ADMIN extends Userdata {/*ye ADMIN or UserData ka ak sak relation bana tha ha isme extend kr ne pr hame pahle vale ka bhi data milega and new vale ak bhi data mielga */
/*    admin : boolean;
    address : string;
}

function DATA (obj : ADMIN){
    obj.
}*/

/*------------------------------------------------------------------*/
// Type alise
/* iski help se hm apne hisab se kud me varible bana sak the ha or unko hisab se used kr sak the ha*/
/*type shankiya =
  number; /* is shankiya me hamne apne hisab ka object banya ha jo ki number iski value ha and 
fir hamne a me shankiya ko assign kra diya ha jo ki ak number ha*/
/*let a: shankiya;

type apple = string;
let friut : apple;

// correct way to used type aslise
type value = string | number | null ;

let a : value;
*/

// union and intersection

// Making of Constructor
//constructor ko bana ne se pahle class likha hota ha or constructor ka kya naam hoga vo bhi
/*class BottleMaker {
//constructor likhna compalsory ha 
    constructor(public name : string , public price : number){

    }
}
/* constructor ko chala ne ka liye new likhan hota ha */
/*let b1 = new BottleMaker("Milton" , 1200)

---------------------------------------------------------*/
//Another Exampe of constructor
/*class humanMaker{
    // hm bydefault age of lkh sak the ha pahle se hi and jarui nai ha constructor mr likhan
    age = 0;
    constructor(public name : string , public ishandsome : boolean){

    }
}
// This both maker are made up of humanMaker
let User1 = new humanMaker("Tarun" , true);
let User2 = new humanMaker("Karan" , false);
*/

//other Example let's make Music
/*
class MusicMaker {
  //NOTE -> optional parameter ko hamresa lat me likha ja tha ha varne uske bad ke bhi option bana ne padthe ha
  constructor(
    public name: string,
    public artist: string,
    public thumbline?: boolean,
    public Purchase?: boolean
  ) {}
}

let Music1 = new MusicMaker("Shoot tha Order", "Jass Mankik", true, false);
let Music2 = new MusicMaker("Do Gallan", "Garry Sundhu", false, true);
*/

/*-----------------------------------------------------------------*/
// this(keyword)
/*class Abcd {
  name = "Tarun";

  changeName() {
    // agr hm class ke andhr koi bhi function ban the ha to use hm method bol the ha or hm kisi bhi chige ko acces kr sak the ha through this keyword
    // Means class ke andhr kisi bhi chige ko acces kr na hoga to use hm this (keyword) se hi acces kr sak the ha 
    this.name = "Karan";
  }
}
*/

// Some Example More
/*
class ABBCD{
    constructor(public name : string , public phoneNo : number){
        
        this.name = name;
    }
}
new ABBCD("Tarun" , 12);
*/

// Access Modifiers
/*class BottleMaker {
  private faltu: string = "Halua";
  constructor(public name: string) {}
}

class AdditonBottle extends BottleMaker {
  constructor(public name: string, public price: number) {
    //hamen super islye likha ha kyu ki ye name BottleMaker se aa reha ha or isko alg se piority dane ka liye hme super likha hoga and braket me parameter ka name
    super(name);
  }
  getvalue() {
    console.log(this.name, this.faltu); // private kr ne pa ma faltu ko acces nai kr pa reha but public kr ne pr ma usko acces kr pa reha hu
  }
}
let Bottle1 = new AdditonBottle("Milton", 1200);
let Bottle2 = new AdditonBottle("Callo", 1100);
console.log(Bottle1);
console.log(Bottle2);
*/

// About Protected -> isme hm parent or child tak hi relation bta bana sak the ha bs and isnke bhar kuch nai kr sak the ha
/*class parentBottle {
  constructor(public name: string, public price: number) {}
}

class childBottle extends parentBottle {
  constructor(public name: string, public price: number) {
    super(name, price);
  }
}
let a1 = new parentBottle("Milton", 1500);
let a2 = new parentBottle("Cellos", 1200);
*/

//Optional Properties -> isme readonly likha hota ha taki hame koi bhi property change na kr ne ho
/*class abcd {
  constructor(
    public readonly name: string,
    public ishandsome: boolean,
    public status?: boolean
  ) {}
  getValue() {
    this.name = "Tarun";// yaha pr name me error islye aa reha ha kyu ki hamne publoic me readonly me name likh diya ha islye 
  }
}
let a1 = new abcd("Hello world", true, false);
a1.getValue();
*/

/*-------------------------------------------------------------*/
//Getter and Setter
/*Getter -> ak asa method jo class me andhe se menthod ki value de and setter ak asa method ha jo method se andhr ki value ko change kr de */
/*class User {
  constructor(public name: string, public age: number) {}
  getName() {  // This is getter
    return this.name;// ye retun vo value kega jo hm khud hi let a1 me likh rahe ha 
  }

  setName(value: string) { // This is setter
    this.name = value; // and hm is setter ki help se getter ki value ko chage kr sak the ha 
  } // and ye name getter se attached ha 
}
let a1 = new User("Tarun", 12);
*/

/*another method are used in typescript*/
/*
class User{
    constructor(public _name : string , public age : number){ } // and underscore islye alga tha th eha ki hm is property ko age setter and getter bana sak the ha

    get name (){ // This is Getter and isme hm A1 me jo bhi value likhnage vo isme aa  kr store hoga 
        return this._name;
    }

    set name (value : string){ // This is Setter and getter ke andhr jo bhi vlaue hogi usko hm setter ki helo se chage kr sak the ha 
         this._name = value;
    }

}
 let A1 = new User ("Tarun" , 121);
*/

/*-------------------------------------------------------------------*/
//Class & Object : Static Members
//Static ki help se hm bina new likhe uski property ko acces kr sak the ha
/*class User {
 static version = 1.1; // hm isko bina new likhe hi acces kr sak the ha by the help of statics word

  static getname() {// hm isko bina new likhe hi acces kr sak the ha by the help of statics word
    return Math.random();
  }
}
*/

/*---------------------------------------------------------*/
//Abstract Class and methods
/* function abcd(name : string ,  age : number , callback : (arg : string) =>  void) {
    callback("Hello");// and ye hello calllback ko call jr reha ha // isme hamne function me ak callback (function) pass kiya ha jo ki argument pass kr tha ha or us argumant me ahe pass kr bhi hota ha ki arguamnt kis type ka ha and use {} me declare me kr na hota ha 
}
abcd("Tarun" , 22 , (arg : string)=>{ // ye arg fucntion me arg ha us se link ha 
    console.log("abcd")// agr hm console.log nai karange to jo bhi callback kr the wakth likh hoga vo chalge ga 
})
*/

/*-------------------------------------------------------------------*/
//optional and defalut parameter
/*function UserData(name : string , age : number , gender? : string){

}
UserData("tarun" , 22 , "male");
UserData("Karun" , 23 , );

*/
//Rest Parameters
/*function abcd(...args : number[]){ // yaha pr hamne function ke paramente kr andhr spread operator ki help se hamne ak array create kr diya ha or ye bhi define kr diya ha ki ye array ak number type ki value store kr tha ha 

}
abcd(1,2,3,4,5,6,76);
*/

/*--------------------------------------------------*/
//Overloading
/*
function abc( a: string ) :void;
function abc ( a: string , b : number) : number;


function abc( a : any , b?: any){ // yaah pr b optional ha
    if(typeof a === "string" && b === undefined) {
        console.log("Hello");
    }

    if(typeof a === "string" && typeof b === "number"){
        return 123;
    }
    else throw console.error("Some went wrong");
    
}

abc("Hello Coders");
abc("Tarun" , 123);
*/

/*-------------------------------------------------------*/
//Generics
// Generics Functions
// Generics interfaces
// Generics Class
/*
function abcd<T>(a: T) {} // Generics me hamne value ko initializatiion kr the wakth use schage bhi kr sk the ha bs hamne <T> likhna hota ha

abcd<string>("Tarun"); // and intialization kr the wakth uski property yaha likh sakk the ha

abcd<number>(121);
*/
/*-0---------------------another example-------------------*/
/*function log<T>(val : T){
    console.log(val)
}
log<string>("Hello Koders")
*/

/*----------------------------------------------------------*/
//Generics interfaces
/*
interface User<T>{
    name : "Tarun";
    age :   number;
    key : T; 
}

function abcd(obj : User<string> ){ }
abcd({name : "Fool" , age :22, key : "adakadkdka"})
*/

/*----------------------------------------------------*/
//Generics classes
/*
class BottleMaker <T>{ // Ye Generics class ha
  constructor(public key: T) {}
}

let A1 = new BottleMaker<string>("Hello");
let A2 = new BottleMaker<string>("Tarun");
console.log(A1);
console.log(A2);
*/
/*---------------------------------------------------------------*/
//Exporting and Importing modules
// Defalults exports
// iska hm simply import export kr the ha jase hm react me kr the ha 
 /*--------------------------------------*/
 // Type Assertion
 // Type Casting
 // Non-null assertion operator

 /*-----------------------------------------------------------*/
 //Types Guards and TypeScript Utility
 // Using typeof and instanceof
 // Partial , Required , Readonly

 function abcs(args : number | string){
    if(typeof args === "number"){
        return "number";
    }
    else if(typeof args === "string"){
        return "string";
    }
    else {
        throw new Error("SOmething went wrong");
    }
 }

 console.log(abcs(11));
 console.log(abcs("Tarun"));

