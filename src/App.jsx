import { useState, useEffect } from 'react'
import './App.css'
import { data } from './data/apiData';
import { makeRewardsDetails, calculateRewardPoints } from "./utils";
import RewardsComponent from './components/RewardsComponent';
import CustomerTransactionsComponent from './components/CustomerTransactionsComponent';
function App() {

  const [customerTransactions, setCutomerTransactions] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rewardsData, setRewardsData] = useState(null)

  const fetchdata = () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), 1000)
    })
  }
  useEffect(() => {
    let cancelled = false;
    const loadData = async () => {
      try {
        const result = await fetchdata();
        if (cancelled) return;
        setCutomerTransactions(result);
        const temp = makeRewardsDetails(result);
        setRewardsData(temp)
      } catch (e) {
        // if (!cancelled) setError("Fetch data failed")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadData();
    return () => {
      cancelled = true;
    }
  }, [])

  if (loading) return (<div className='loading'>Loading Customer transaction data</div>)
  if (error) return (<div className='error'>{error}</div>)

  const { summary, monthLabels, monthOrder } = rewardsData;
  return (
    <>
      <h2>Total Rewards for Each customer</h2>

      <RewardsComponent
        summary={summary}
        monthOrder={monthOrder}
        monthLabels={monthLabels}
      />
      <h2>All Customer Transactions</h2>
      <CustomerTransactionsComponent transactions={customerTransactions} />
    </>
  )
}

export default App
