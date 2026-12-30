//ORDER TRACKING SIMULATOR Time limit

const orders = [{ orderID: 1, customerName: "Rahul" }];

console.log("Order Recieved");

function paymentVerification() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let paymentStatus = false;
      if (paymentStatus) {
        resolve("payment successful !");
      } else {
        reject("Payment Failed !");
      }
    }, 2000);
  });
}

function packingOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Packed !");
    }, 3000);
  });
}

function dispatchOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Dispatched !");
    }, 3000);
  });
}

async function trackingOrder() {
  try {
    console.log(await paymentVerification());
    console.log(await packingOrder());
    console.log(await dispatchOrder());
    console.log("Order completed!");


  } catch (error) {
    console.log(error);
    console.log("Order stopped!");
  }
}

//trackingOrder();

function devilveryCheck(place , time){
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        console.log(place + "Delivery" + time)
    }, 2000);
    })

}


async function sequentialDelivery() {
    await devilveryCheck("Mumbai" , "2hr")
    await devilveryCheck("Surat" , "1hr")
}

async function parallelDelivery() {
    const res = await Promise.all([
        devilveryCheck("ahmdabad", "5hr"),
        devilveryCheck("vapi", "2hr")

    ])
    console.log(res)
}

sequentialDelivery()
parallelDelivery()