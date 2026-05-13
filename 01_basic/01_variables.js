const accountId = 12345
let accountEmail = "anirathore12345@gmail.com" 
var accountPassword = "11223344"
accountCity = "Bhopal"
let accountState;

// accountId = 2  // not allowed

accountEmail = "animeshrathore75@gmail.com"
accountPassword = "212121"
accountCity = "Nagda"

/*
prefer not to use var
because of issue in block scope and functional acope
*/
console.log(accountId);

console.table([accountId, accountPassword, accountCity, accountEmail, accountState])