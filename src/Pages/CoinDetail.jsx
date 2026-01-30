import React from 'react';
import { useEffect,useState,useContext } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { useParams } from 'react-router-dom';
import Thumbs from '../Components/Thumbs';
import { FavoriteContext } from '../App';


const CoinDetailPage = () => {
    const params = useParams()

    // context
    const{idSet,handleFavorites} = useContext(FavoriteContext)
    
    const [data,setData] =useState({})
  if (!data) return <div className="min-h-screen bg-[#0b0f14] flex items-center justify-center text-amber-200">Loading coin data...</div>;

    useEffect(()=>{
          const apiKey = import.meta.env.VITE_CG_API_KEY;
          const options = { method: 'GET', headers: { 'x-cg-api-key': apiKey } };

        fetch(`https://api.coingecko.com/api/v3/coins/${params.id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=true`, options)
            .then(res => res.json())
            .then(res => setData(res))
            .catch(err => console.error(err));
    },[params.id])
    



  // --- 1. STRICT USD DATA EXTRACTION ---
  const marketData = data.market_data || {};
  
  // Prices
  const currentPrice = marketData.current_price?.usd || 0;
  const ath = marketData.ath?.usd || 0;
  const atl = marketData.atl?.usd || 0;
  
  // 24h High/Low
  const high24h = marketData.high_24h?.usd || 0;
  const low24h = marketData.low_24h?.usd || 0;

  // Market Cap & Volume
  const marketCap = marketData.market_cap?.usd || 0;
  const fullyDilutedValuation = marketData.fully_diluted_valuation?.usd || 0;
  const totalVolume = marketData.total_volume?.usd || 0;

  // Percentage Changes
  const priceChange24h = marketData.price_change_percentage_24h || 0;
  
  // --- 2. CHART DATA PREPARATION ---
  const rawSparkline = marketData.sparkline_7d?.price || [];
  const chartData = rawSparkline.map((price, index) => ({
    index,
    price,
  }));

  const isPositive = priceChange24h >= 0;

  // --- HELPERS ---
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  const formatCompactCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(val);
  };

  const formatPercentage = (val) => {
    if (val === undefined || val === null) return 'N/A';
    return `${val > 0 ? '+' : ''}${val.toFixed(2)}%`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] p-6 font-sans text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* --- HEADER --- */}
        <div className="bg-[#131619] rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center border border-gray-800 shadow-xl">
          <div className="flex items-center gap-5 mb-4 md:mb-0">
            <img 
              src={data.image?.large} 
              alt={data.name} 
              className="w-16 h-16 rounded-full border-2 border-amber-500/20 shadow-lg shadow-amber-500/10" 
            />
            
            <div>
              <h1 className="text-4xl font-bold bg-linear-to-r from-orange-300 via-amber-300 to-amber-50 bg-clip-text text-transparent">
                {data.name}
              </h1>
              
              <div className="flex items-center gap-3 mt-1">
                <div
                className='text-2xl'
                onClick={()=>handleFavorites({id:data.id,large:data.image.large,name:data.name,symbol:data.symbol})}
                >
              {idSet.has(data.id) ?<Thumbs on={true} />:<Thumbs />}

                </div>

                <span className="uppercase font-bold text-gray-400 tracking-wider">{data.symbol}</span>
                <span className="bg-linear-to-r from-amber-500 to-orange-500 text-black text-xs px-2 py-0.5 rounded font-bold">
                  Rank #{data.market_cap_rank}
                </span>
                
              </div>
              
            </div>
            
          </div>

          <div className="text-right">
            <div className="text-4xl font-bold text-white tracking-tight">
              {formatCurrency(currentPrice)}
            </div>
            <div className={`text-lg font-medium mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {formatPercentage(priceChange24h)} (24h)
            </div>
            
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* --- LEFT COLUMN: CHART & INFO --- */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* PRICE CHART SECTION */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold bg-linear-to-r from-orange-200 to-amber-50 bg-clip-text text-transparent">
                  7-Day Price Trend (USD)
                </h2>
                <div className="text-sm text-gray-400 font-medium">
                  <span className="mr-4">Low: <span className="text-white">{formatCurrency(Math.min(...rawSparkline))}</span></span>
                  <span>High: <span className="text-white">{formatCurrency(Math.max(...rawSparkline))}</span></span>
                </div>
              </div>
              
              <div className="h-87.5 w-full">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        formatter={(value) => [formatCurrency(value), 'Price']}
                        labelFormatter={() => ''}
                        contentStyle={{ 
                          backgroundColor: '#0b0f14', 
                          border: '1px solid #374151', 
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                        itemStyle={{ color: '#fbbf24' }}
                      />
                      <YAxis domain={['auto', 'auto']} hide={true} />
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        stroke={isPositive ? "#4ade80" : "#f87171"} 
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6, fill: '#fff' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    No chart data available
                  </div>
                )}
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 bg-linear-to-r from-orange-200 to-amber-50 bg-clip-text text-transparent">
                About {data.name}
              </h3>
              <div 
                className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: data.description?.en || 'No description available.' }} 
              />
            </div>
          </div>

          {/* --- RIGHT COLUMN: STATS & HISTORY --- */}
          <div className="space-y-6">
            
            {/* KEY MARKET STATS */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
              <h3 className="text-lg font-semibold mb-5 text-white">Market Stats (USD)</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400">Market Cap</span>
                  <span className="font-medium text-white">{formatCompactCurrency(marketCap)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400">Volume (24h)</span>
                  <span className="font-medium text-white">{formatCompactCurrency(totalVolume)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-800">
                  <span className="text-gray-400">FDV</span>
                  <span className="font-medium text-white">{formatCompactCurrency(fullyDilutedValuation)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">Circulating Supply</span>
                  <span className="font-medium text-white">
                    {new Intl.NumberFormat('en-US').format(marketData.circulating_supply)} <span className="text-amber-400 text-xs">{data.symbol?.toUpperCase()}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 24H RANGE SLIDER */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
              <h3 className="text-lg font-semibold mb-4 text-white">24h Range</h3>
              <div className="relative h-2 bg-gray-700 rounded-full mt-6 mb-2">
                {/* Range Bar */}
                <div 
                  className="absolute top-0 bottom-0 bg-linear-to-r from-orange-400 to-amber-400 rounded-full"
                  style={{ left: '0%', right: '0%' }} 
                ></div>
                {/* Current Price Marker */}
                <div 
                  className="absolute w-4 h-4 bg-amber-100 rounded-full border-2 border-orange-500 shadow-[0_0_10px_rgba(251,191,36,0.5)] -top-1"
                  style={{ 
                    left: `${Math.min(100, Math.max(0, ((currentPrice - low24h) / (high24h - low24h)) * 100))}%`,
                    transform: 'translateX(-50%)' 
                  }}
                />
              </div>
              <div className="flex justify-between text-xs font-medium text-gray-400 mt-3">
                <div className="text-left">
                  <span>Low</span>
                  <div className="text-white mt-1">{formatCurrency(low24h)}</div>
                </div>
                <div className="text-right">
                  <span>High</span>
                  <div className="text-white mt-1">{formatCurrency(high24h)}</div>
                </div>
              </div>
            </div>

            {/* HISTORICAL HIGHS & LOWS */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
              <h3 className="text-lg font-semibold mb-5 text-white">Historical Performance</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-medium text-gray-400">All-Time High</span>
                    <span className="font-bold text-white">{formatCurrency(ath)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                     <span className="text-red-400">{formatPercentage(marketData.ath_change_percentage?.usd)}</span>
                     <span className="text-gray-500">{formatDate(marketData.ath_date?.usd)}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-medium text-gray-400">All-Time Low</span>
                    <span className="font-bold text-white">{formatCurrency(atl)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                     <span className="text-green-400">{formatPercentage(marketData.atl_change_percentage?.usd)}</span>
                     <span className="text-gray-500">{formatDate(marketData.atl_date?.usd)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PERCENTAGE CHANGES TABLE */}
            <div className="bg-[#131619] rounded-2xl p-6 border border-gray-800">
               <h3 className="text-lg font-semibold mb-4 text-white">Returns (USD)</h3>
               <div className="space-y-3">
                 {[
                   { label: '24h', val: priceChange24h },
                   { label: '7d', val: marketData.price_change_percentage_7d },
                   { label: '30d', val: marketData.price_change_percentage_30d },
                   { label: '1y', val: marketData.price_change_percentage_1y },
                 ].map((item) => (
                   <div key={item.label} className="flex justify-between items-center text-sm border-b border-gray-800 last:border-0 pb-2 last:pb-0">
                     <span className="text-gray-400 font-medium">{item.label}</span>
                     <span className={`font-bold ${item.val >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                       {formatPercentage(item.val)}
                     </span>
                   </div>
                 ))}
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinDetailPage;