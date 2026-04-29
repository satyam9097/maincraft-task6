const products = [];

for(let i=1;i<=20;i++){
products.push({
id:i,
name:"Product "+i,
price:Math.floor(Math.random()*5000)+500,
img:`https://picsum.photos/300?random=${i}`
});
}