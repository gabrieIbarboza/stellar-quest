import * as StellarSdk from '@stellar/stellar-sdk';

export default async function level2HomeDomain() {
    const {
        Keypair,    
        Server,
        TransactionBuilder,
        Networks,
        Operation,
        BASE_FEE
    } = require('stellar-sdk')
    const { friendbot } = require('@runkit/elliotfriend/sq-learn-utils/1.0.6')

    const questKeypair = Keypair.fromSecret('SAIDGZH26XQ3J4W5JGHFJ5R3LDYJR2QF26GJKSDO7IQRTDJFITQW57AJ')
    await friendbot(questKeypair.publicKey())

    const server = new Server('https://horizon-testnet.stellar.org')
    const questAccount = await server.loadAccount(questKeypair.publicKey())

    const transaction = new TransactionBuilder(
    questAccount, {
        fee: BASE_FEE,
        networkPassphrase: Networks.TESTNET
    })
    .addOperation(Operation.setOptions({
        homeDomain: 'example.runkit.sh'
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