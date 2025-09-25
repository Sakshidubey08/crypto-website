import React from 'react'
import HeroSec from './HeroSec'
import CryptoCard from './CryptoCard'
import BuyCrypto from './BuyCrypto'
import MarketUpdate from './MarketUpdate'
import group from '../assets/image6.png'
import Crypto from './Crypto'
import Trade from './Trade'
import Chains from './Chains'
import Earn from './Earn'
import Footer from './Footer'
const Home = () => {
  return (
    <>
    <HeroSec/>
    <CryptoCard/>
    <BuyCrypto/>
    <MarketUpdate/>
   <div className='flex justify-center'>
  <img src={group} className='w-[800px]' /></div>
  <Crypto/>
  <Trade/>
  <Chains/>
  <Earn/>
  <Footer/>

    </>
  )
}

export default Home