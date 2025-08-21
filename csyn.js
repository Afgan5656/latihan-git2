let senjata;

function orderpistol(callback) {
    console.log("order G18 ");

    setTimeout(() => {
        senjata  = "🔫🔫";
        callback(senjata);
    }, 500000);
    console.log("Order Berhasil, Silahkan Menunggu");
    }

    function pistol(){
        console.log(`G18 ${senjata}`);
    }

    orderpistol(pistol);
    console.log("mengaji sambil menunggu")