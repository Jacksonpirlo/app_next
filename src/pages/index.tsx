import ProductList from "@/components/ProductList";
export default function Home() {
  const numbers = (limit: number):void => {
    for (let i = 0; i <= limit; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log(i,'Fizz');
        } else if (i % 3 == 0) {
            console.log(i,'Buzz')
        } else if (i % 5 == 0) {
            console.log(i,'FizzBuzz')
        }
    }
}
numbers(100)
  return (

   <>
   <ProductList />
   </>

  );
}
