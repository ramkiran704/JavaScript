function fun1(){
    console.log("1");
    fun2();
}
function fun2(){
    console.log("2");
    fun3();
}
function fun3(){
    console.log("3")
}
fun1();
