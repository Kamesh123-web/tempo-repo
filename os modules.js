const os =require('os')
const { relative } = require('path')

//info about current user 
const user = os.userInfo()
console.log(user)


console.log(`system uptime is ${os.uptime()} seconds`)


const currentOS={
  name :os.type(),
  release:os.release(),
  totalmem:os.totalmem(),
  freemem:os.freemem(),
}
console.log(currentOS)