import StellarSdk from '@stellar/stellar-sdk';
const { Keypair, Horizon, TransactionBuilder, Networks, Operation, BASE_FEE } = StellarSdk;

export default async function level2HomeDomain() {
    const questKeypair = Keypair.fromSecret('SAIDGZH26XQ3J4W5JGHFJ5R3LDYJR2QF26GJKSDO7IQRTDJFITQW57AJ')
    //await friendbot(questKeypair.publicKey())

    const server = new Horizon.Server('https://horizon-testnet.stellar.org')
    const questAccount = await server.loadAccount(questKeypair.publicKey())

    const transaction = new TransactionBuilder(
    questAccount, {
        fee: BASE_FEE,
        networkPassphrase: Networks.TESTNET
    })
    .addOperation(Operation.setOptions({
        homeDomain: 'stellar-home-domain.wasmer.app'
    }))
    .setTimeout(30)
    .build()

    transaction.sign(questKeypair)

    try {
        const res = await server.submitTransaction(transaction)
        console.log(`Transaction Successful! Hash: ${res.hash}`)
    } catch (error) {
        console.log(`${error}. More details:\n${JSON.stringify(error.response.data.extras, null, 2)}`)
    }
}

async function friendbot(publicKey) {
    const response = await fetch(`https://friendbot.stellar.org?addr=${publicKey}`);
    if (!response.ok) {
        throw new Error(`Friendbot failed: ${response.statusText}`);
    }
    console.log(`Friendbot funded account: ${publicKey}`);
}