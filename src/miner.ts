import {
  Miner__Mined as Miner__MinedEvent,
  Miner__MinerFee as Miner__MinerFeeEvent,
  Miner__Minted as Miner__MintedEvent,
  Miner__ProviderFee as Miner__ProviderFeeEvent,
  Miner__TreasuryFee as Miner__TreasuryFeeEvent,
  Miner__TreasurySet as Miner__TreasurySetEvent,
  OwnershipTransferred as OwnershipTransferredEvent
} from "../generated/Miner/Miner"
import {
  Miner__Mined,
  Miner__MinerFee,
  Miner__Minted,
  Miner__ProviderFee,
  Miner__TreasuryFee,
  Miner__TreasurySet,
  OwnershipTransferred
} from "../generated/schema"

export function handleMiner__Mined(event: Miner__MinedEvent): void {
  let entity = new Miner__Mined(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.sender = event.params.sender
  entity.miner = event.params.miner
  entity.price = event.params.price
  entity.uri = event.params.uri

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMiner__MinerFee(event: Miner__MinerFeeEvent): void {
  let entity = new Miner__MinerFee(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.miner = event.params.miner
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMiner__Minted(event: Miner__MintedEvent): void {
  let entity = new Miner__Minted(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.miner = event.params.miner
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMiner__ProviderFee(event: Miner__ProviderFeeEvent): void {
  let entity = new Miner__ProviderFee(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.provider = event.params.provider
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMiner__TreasuryFee(event: Miner__TreasuryFeeEvent): void {
  let entity = new Miner__TreasuryFee(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.treasury = event.params.treasury
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleMiner__TreasurySet(event: Miner__TreasurySetEvent): void {
  let entity = new Miner__TreasurySet(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.treasury = event.params.treasury

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleOwnershipTransferred(
  event: OwnershipTransferredEvent
): void {
  let entity = new OwnershipTransferred(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.previousOwner = event.params.previousOwner
  entity.newOwner = event.params.newOwner

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
