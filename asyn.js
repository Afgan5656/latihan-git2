let makanan;

function orderHotDog(callback) {
    console.log("order kebab 2");

    setTimeout(() => {
        makanan = "🌭🌭";
        callback(makanan);
    }, 500000);
    console.log("Order Berhasil, Silahkan Menunggu");
    }

    function makan(){
        console.log(`makan ${makanan}`);
    }

    orderHotDog(makan);
    console.log("membaca koran sambil menunggu")
   