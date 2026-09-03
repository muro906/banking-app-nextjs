import React from 'react'
import HeaderBox from '@/components/HeaderBox'
import TotalBalanceBox from '@/components/TotalBalanceBox'
import RightSideBar from '../../components/RightSideBar';

const Home = () => {
    const loggedIn = {
        firstName : "Millicent",
        lastName: "Maina",
        email: "contact@millie.com"
    }
  return (
    <section className='home'>
        <div className='home-content'>
            <header className='home-header'>
                <HeaderBox
                    type="greeting"
                    title="Welcome"
                    user={loggedIn?.firstName || 'Guest'}
                    subtext="Access and manage your accounts and transactions"
                />
                <TotalBalanceBox
                    accounts = {[]}
                    totalBanks = {1}
                    totalCurrentBalance = {1250.35}
                />
            </header>
            RECENT TRANSACTIONS

        </div>
        <RightSideBar
        user={loggedIn}
        transactions={[]}
        banks={[{currentBalance: 123.50,mask: '1234'}, {currentBalance: 90.76, mask:'1234'}]}
        />
    </section>
  )
}

export default Home