import React from 'react'
import contractDetails from '../public/contractDetail.json'
import { Link, useParams } from 'react-router-dom'
import SidebarButton from '../components/SidebarButton';
import { Calendar, SignalLow, SignalLowIcon, TriangleAlert, User } from 'lucide-react';

function ContractDetail() {
    const {id} = useParams();
    const contractDetail = contractDetails.find((c) => c.id === id)

    if(!contractDetail){
        return <div className="p-6 text-red-500">Contract not found!</div>
    }
  return (
<div className="overflow-x-auto max-h-[500px] p-2">
  
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
    <div className="w-full md:w-30">
      <Link to={"/dashboard"}>
        <SidebarButton label={"Dashboard"} />
      </Link>
    </div>

    <div className="flex flex-col text-center md:text-left">
      <h1 className="text-lg md:text-xl font-bold">{contractDetail.name}</h1>
      <h3 className="text-gray-600 text-sm md:text-md">{contractDetail.parties}</h3>
    </div>

    <div className="w-full md:w-40">
      <SidebarButton label={"View Evidence"} />
    </div>
  </div>

  
  <div className="bg-gray-100 mt-5 border border-gray-300 shadow-sm rounded-lg px-4 py-2">
    <h1 className="text-md font-semibold text-gray-800">Contract Overview</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5 mb-2 text-gray-800">
      <div className="flex text-sm items-center gap-2">
        <Calendar />
        <div>
          <p>Start date</p>
          <p>{contractDetail.start}</p>
        </div>
      </div>
      <div className="flex text-sm items-center gap-2">
        <Calendar />
        <div>
          <p>Expire date</p>
          <p>{contractDetail.expiry}</p>
        </div>
      </div>
      <div className="flex text-sm items-center gap-2">
        <User />
        <div>
          <p>Status</p>
          <p className="text-white bg-black rounded-sm text-xs p-1">
            {contractDetail.status}
          </p>
        </div>
      </div>
      <div className="flex text-sm items-center gap-2">
        <TriangleAlert />
        <div>
          <p>Risk Level</p>
          <p className="text-white bg-blue-500 rounded-sm text-xs p-1">
            {contractDetail.risk}
          </p>
        </div>
      </div>
    </div>
  </div>

  
  <div className="flex flex-col lg:flex-row gap-4 items-stretch">
    
    <div className="bg-gray-100 mt-5 border border-gray-300 shadow-sm rounded-lg px-4 py-2 w-full lg:w-1/2">
      <h1 className="text-md font-semibold text-gray-800 mb-5">
        Contract Clauses
      </h1>
      <div>
        {contractDetail.clauses.map((clause) => (
          <div
            key={clause.title}
            className="flex flex-col sm:flex-row border border-gray-300 rounded-md p-4 mb-2 text-gray-800 text-sm justify-between"
          >
            <div>
              <p className="text-md font-semibold">{clause.title}</p>
              <p>{clause.summary}</p>
            </div>
            <div className="mt-2 sm:mt-0">
              <p>Confidence score</p>
              <p className="text-black font-semibold">{clause.confidence}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    
    <div className="bg-gray-100 mt-5 border border-gray-300 shadow-sm rounded-lg px-4 py-2 w-full lg:w-1/2">
      <h1 className="text-md font-semibold text-gray-800 mb-5">
        AI Insight and Recommendations
      </h1>
      <div>
        {contractDetail.insights.map((insight) => (
          <div
            key={insight.risk}
            className="border border-gray-300 rounded-md p-4 mb-2 text-gray-800 text-sm"
          >
            <p className="text-md font-semibold">{insight.risk}</p>
            <p>{insight.message}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

  )
}

export default ContractDetail