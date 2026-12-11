function isTriangle(a,b,c){
  if( a <= 0|| b <= 0|| c <= 0){
    return false;
  } if ((a + b) > c && (a + c) > b && (b + c) > a){
    return true;
  } else {
    return false;
  }
}
console.log(isTriangle(2,6,8));