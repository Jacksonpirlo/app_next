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
    <section className="flex justify-center items-center h-screen">
      <h1 className="cursor-pointer hover:text-blue-500 ease-in-out duration-300">Fizz buzz</h1>
    </section>
  );
}
