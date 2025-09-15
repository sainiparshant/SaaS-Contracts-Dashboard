import React, { useState } from 'react'
import contracts from '../public/contracts.json'
import { Link } from 'react-router-dom'

function Dashboard() {

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("")
  const [risk, setRisk] = useState("")

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch = contract.name.toLowerCase().includes(search.toLowerCase()) || 
                        contract.parties.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = status ? contract.status === status : true
    const matchesRisk = risk ? contract.risk === risk : true

     return matchesSearch && matchesStatus && matchesRisk
  });

  return (
    <div className="p-3 md:p-6 bg-[#f7fafc] rounded-lg shadow-md border  border-gray-200">
      <h1 className="text-xl font-semibold mb-4">Contracts</h1>

      
      <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:items-center mb-5">
        <input
          placeholder="Search by name or parties..."
          className="w-full md:w-1/3 px-3 py-2 shadow-md border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full md:w-auto px-4 py-2 shadow-md border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Renewal Due">Renewal Due</option>
        </select>

        <select
          className="w-full md:w-auto px-4 py-2 shadow-md border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
        >
          <option value="">All Risk Levels</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

     
<div className="rounded-md border border-gray-200 shadow-sm">
  
  <div className="hidden md:block overflow-x-auto">
    <table className="min-w-full text-xs md:text-sm">
      <thead className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider sticky top-0">
        <tr>
          <th className="px-3 py-2 text-left">Contract Name</th>
          <th className="px-3 py-2 text-left">Parties</th>
          <th className="px-3 py-2 text-left">Expiry Date</th>
          <th className="px-3 py-2 text-left">Status</th>
          <th className="px-3 py-2 text-left">Risk Score</th>
          <th className="px-3 py-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {filteredContracts.map((contract) => (
          <tr key={contract.id} className="hover:bg-gray-100 transition-colors">
            <td className="px-3 py-2 border-y border-gray-200 font-medium text-gray-800 whitespace-nowrap">
              {contract.name}
            </td>
            <td className="px-3 py-2 border-y border-gray-200 whitespace-nowrap">
              {contract.parties}
            </td>
            <td className="px-3 py-2 border-y border-gray-200 whitespace-nowrap">
              {contract.expiry}
            </td>
            <td className="px-3 py-2 border-y border-gray-200 whitespace-nowrap">
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium
                  ${contract.status === 'Active' ? 'bg-gray-800 text-white' : ''}
                  ${contract.status === 'Expired' ? 'bg-red-500 text-white' : ''}
                  ${contract.status === 'Renewal Due' ? 'bg-yellow-500 text-white' : ''}
                `}
              >
                {contract.status}
              </span>
            </td>
            <td className="px-3 py-2 border-y border-gray-200 whitespace-nowrap">
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium
                  ${contract.risk === 'Low' ? 'bg-gray-200 text-gray-700' : ''}
                  ${contract.risk === 'Medium' ? 'bg-indigo-500 text-white' : ''}
                  ${contract.risk === 'High' ? 'bg-red-500 text-white' : ''}
                `}
              >
                {contract.risk}
              </span>
            </td>
            <td className="px-3 py-2 border-y border-gray-200 whitespace-nowrap">
              <Link
                to={`/dashboard/${contract.id}`}
                className="px-3 py-1 text-xs rounded-md border border-gray-200 bg-white hover:bg-gray-100 cursor-pointer"
              >
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

 
  <div className="block md:hidden divide-y divide-gray-200">
    {filteredContracts.map((contract) => (
      <div key={contract.id} className="p-3">
        <p className="font-medium text-gray-800">{contract.name}</p>
        <p className="text-xs text-gray-500">Parties: {contract.parties}</p>
        <p className="text-xs text-gray-500">Expiry: {contract.expiry}</p>
        <p className="text-xs mt-1">Status: {contract.status}</p>
        <p className="text-xs mt-1">Risk: {contract.risk}</p>
        <Link
          to={`/dashboard/${contract.id}`}
          className="inline-block mt-2 px-3 py-1 text-xs rounded-md border border-gray-200 bg-white hover:bg-gray-100 cursor-pointer"
        >
          View
        </Link>
      </div>
    ))}
  </div>
</div>


    </div>
  )
}

export default Dashboard