import { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Card, 
  CardContent, 
  TextField, 
  MenuItem, 
  Typography, 
  Box,
  Autocomplete,
  FormControl,
  InputLabel,
  Select,
  SelectChangeEvent,
  Checkbox,
  FormControlLabel,
  Slider,
  Button,
  IconButton,
  Divider
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { motion } from 'framer-motion';
import HeikenAshiChart from './HeikenAshiChart';
import './tradeadvisor.css';

interface StockData {
  ticker: string;
  companyName: string;
  type?: 'stock' | 'forex' | 'crypto';
  source?: 'yahoo' | 'j2t';
}

interface Indicator {
  id: string;
  name: string;
  enabled: boolean;
  params: { [key: string]: number };
  color?: string;
}

interface IndicatorTemplate {
  name: string;
  defaultParams: { [key: string]: number };
  paramRanges: { [key: string]: { min: number; max: number } };
}

const stockDatabase: StockData[] = [
  // Major Tech Stocks
  { ticker: 'AAPL', companyName: 'Apple Inc.' },
  { ticker: 'GOOGL', companyName: 'Alphabet Inc. (Class A)' },
  { ticker: 'GOOG', companyName: 'Alphabet Inc. (Class C)' },
  { ticker: 'MSFT', companyName: 'Microsoft Corporation' },
  { ticker: 'AMZN', companyName: 'Amazon.com Inc.' },
  { ticker: 'META', companyName: 'Meta Platforms Inc.' },
  { ticker: 'NVDA', companyName: 'NVIDIA Corporation' },
  { ticker: 'TSLA', companyName: 'Tesla Inc.' },
  { ticker: 'NFLX', companyName: 'Netflix Inc.' },
  { ticker: 'ADBE', companyName: 'Adobe Inc.' },
  { ticker: 'CRM', companyName: 'Salesforce Inc.' },
  { ticker: 'ORCL', companyName: 'Oracle Corporation' },
  { ticker: 'CSCO', companyName: 'Cisco Systems Inc.' },
  { ticker: 'INTC', companyName: 'Intel Corporation' },
  { ticker: 'AMD', companyName: 'Advanced Micro Devices Inc.' },
  { ticker: 'QCOM', companyName: 'QUALCOMM Inc.' },
  { ticker: 'TXN', companyName: 'Texas Instruments Inc.' },
  { ticker: 'AVGO', companyName: 'Broadcom Inc.' },
  { ticker: 'NOW', companyName: 'ServiceNow Inc.' },
  { ticker: 'SNOW', companyName: 'Snowflake Inc.' },
  { ticker: 'PLTR', companyName: 'Palantir Technologies Inc.' },
  
  // Financial Sector
  { ticker: 'JPM', companyName: 'JPMorgan Chase & Co.' },
  { ticker: 'BAC', companyName: 'Bank of America Corp.' },
  { ticker: 'WFC', companyName: 'Wells Fargo & Co.' },
  { ticker: 'GS', companyName: 'Goldman Sachs Group Inc.' },
  { ticker: 'MS', companyName: 'Morgan Stanley' },
  { ticker: 'C', companyName: 'Citigroup Inc.' },
  { ticker: 'BLK', companyName: 'BlackRock Inc.' },
  { ticker: 'SCHW', companyName: 'Charles Schwab Corp.' },
  { ticker: 'AXP', companyName: 'American Express Co.' },
  { ticker: 'V', companyName: 'Visa Inc.' },
  { ticker: 'MA', companyName: 'Mastercard Inc.' },
  { ticker: 'PYPL', companyName: 'PayPal Holdings Inc.' },
  { ticker: 'SQ', companyName: 'Block Inc.' },
  { ticker: 'COIN', companyName: 'Coinbase Global Inc.' },
  
  // Healthcare
  { ticker: 'JNJ', companyName: 'Johnson & Johnson' },
  { ticker: 'UNH', companyName: 'UnitedHealth Group Inc.' },
  { ticker: 'PFE', companyName: 'Pfizer Inc.' },
  { ticker: 'ABBV', companyName: 'AbbVie Inc.' },
  { ticker: 'TMO', companyName: 'Thermo Fisher Scientific Inc.' },
  { ticker: 'LLY', companyName: 'Eli Lilly and Co.' },
  { ticker: 'MRK', companyName: 'Merck & Co. Inc.' },
  { ticker: 'ABT', companyName: 'Abbott Laboratories' },
  { ticker: 'DHR', companyName: 'Danaher Corporation' },
  
  // Consumer & Retail
  { ticker: 'WMT', companyName: 'Walmart Inc.' },
  { ticker: 'HD', companyName: 'Home Depot Inc.' },
  { ticker: 'COST', companyName: 'Costco Wholesale Corp.' },
  { ticker: 'MCD', companyName: 'McDonald\'s Corp.' },
  { ticker: 'NKE', companyName: 'Nike Inc.' },
  { ticker: 'SBUX', companyName: 'Starbucks Corp.' },
  { ticker: 'TGT', companyName: 'Target Corp.' },
  { ticker: 'LOW', companyName: 'Lowe\'s Companies Inc.' },
  
  // Consumer Goods
  { ticker: 'PG', companyName: 'Procter & Gamble Co.' },
  { ticker: 'KO', companyName: 'Coca-Cola Co.' },
  { ticker: 'PEP', companyName: 'PepsiCo Inc.' },
  { ticker: 'PM', companyName: 'Philip Morris International Inc.' },
  { ticker: 'MO', companyName: 'Altria Group Inc.' },
  
  // Media & Entertainment
  { ticker: 'DIS', companyName: 'Walt Disney Co.' },
  { ticker: 'CMCSA', companyName: 'Comcast Corp.' },
  { ticker: 'T', companyName: 'AT&T Inc.' },
  { ticker: 'VZ', companyName: 'Verizon Communications Inc.' },
  { ticker: 'TMUS', companyName: 'T-Mobile US Inc.' },
  
  // Industrial
  { ticker: 'BA', companyName: 'Boeing Co.' },
  { ticker: 'CAT', companyName: 'Caterpillar Inc.' },
  { ticker: 'GE', companyName: 'General Electric Co.' },
  { ticker: 'HON', companyName: 'Honeywell International Inc.' },
  { ticker: 'UPS', companyName: 'United Parcel Service Inc.' },
  { ticker: 'FDX', companyName: 'FedEx Corp.' },
  
  // Energy
  { ticker: 'XOM', companyName: 'Exxon Mobil Corp.' },
  { ticker: 'CVX', companyName: 'Chevron Corp.' },
  { ticker: 'COP', companyName: 'ConocoPhillips' },
  { ticker: 'SLB', companyName: 'Schlumberger NV' },
  
  // Investment Companies
  { ticker: 'BRK.B', companyName: 'Berkshire Hathaway Inc. Class B' },
  
  // ETFs (popular indices)
  { ticker: 'SPY', companyName: 'SPDR S&P 500 ETF Trust' },
  { ticker: 'QQQ', companyName: 'Invesco QQQ Trust' },
  { ticker: 'IWM', companyName: 'iShares Russell 2000 ETF' },
  { ticker: 'DIA', companyName: 'SPDR Dow Jones Industrial Average ETF' },
  { ticker: 'VTI', companyName: 'Vanguard Total Stock Market ETF' },
  { ticker: 'VOO', companyName: 'Vanguard S&P 500 ETF' },
];

const timeframes = [
  { value: '1m', label: '1 Minute' },
  { value: '5m', label: '5 Minutes' },
  { value: '15m', label: '15 Minutes' },
  { value: '30m', label: '30 Minutes' },
  { value: '1h', label: '1 Hour' },
  { value: '4h', label: '4 Hours' },
  { value: '1d', label: '1 Day' },
  { value: '1w', label: '1 Week' },
  { value: '1M', label: '1 Month' },
];

const availableIndicators: IndicatorTemplate[] = [
  { name: 'SMA', defaultParams: { period: 20 }, paramRanges: { period: { min: 5, max: 200 } } },
  { name: 'EMA', defaultParams: { period: 20 }, paramRanges: { period: { min: 5, max: 200 } } },
  { name: 'WMA', defaultParams: { period: 20 }, paramRanges: { period: { min: 5, max: 200 } } },
  { name: 'RSI', defaultParams: { period: 14 }, paramRanges: { period: { min: 2, max: 50 } } },
  { name: 'MACD', defaultParams: { fast: 12, slow: 26, signal: 9 }, paramRanges: { fast: { min: 5, max: 50 }, slow: { min: 10, max: 100 }, signal: { min: 5, max: 50 } } },
  { name: 'Bollinger Bands', defaultParams: { period: 20, deviation: 2 }, paramRanges: { period: { min: 5, max: 100 }, deviation: { min: 1, max: 5 } } },
  { name: 'Stochastic', defaultParams: { k: 14, d: 3 }, paramRanges: { k: { min: 5, max: 50 }, d: { min: 1, max: 10 } } },
  { name: 'ATR', defaultParams: { period: 14 }, paramRanges: { period: { min: 5, max: 50 } } },
  { name: 'CCI', defaultParams: { period: 20 }, paramRanges: { period: { min: 5, max: 100 } } },
  { name: 'Parabolic SAR', defaultParams: { acceleration: 0.02, maximum: 0.2 }, paramRanges: { acceleration: { min: 0.01, max: 0.1 }, maximum: { min: 0.1, max: 0.5 } } },
];

function TradeAdvisor() {
  const { t } = useTranslation();
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [timeframe, setTimeframe] = useState<string>('1d');
  const [chartData, setChartData] = useState<any[]>([]);
  const [indicators, setIndicators] = useState<Indicator[]>([]);
  const [selectedIndicatorType, setSelectedIndicatorType] = useState<string>('');
  const [newIndicatorParams, setNewIndicatorParams] = useState<{ [key: string]: number }>({});
  const [availableStocks, setAvailableStocks] = useState<StockData[]>(stockDatabase);
  const [loadingInstruments, setLoadingInstruments] = useState<boolean>(true);
  
  // Fetch J2T instruments on mount
  useEffect(() => {
    const fetchJ2TInstruments = async () => {
      try {
     
        const response = await fetch(`/api/auth/j2t/instruments`);
        
        if (response.ok) {
          const data = await response.json();
          
          // Transform J2T instruments to StockData format
          const j2tInstruments: StockData[] = data.d.map((inst: any) => ({
            ticker: inst.name,
            companyName: inst.description,
            type: inst.type,
            source: 'j2t'
          }));
          
          // Merge with existing Yahoo Finance stocks (avoid duplicates)
          const existingTickers = new Set(stockDatabase.map(s => s.ticker));
          const newInstruments = j2tInstruments.filter(inst => !existingTickers.has(inst.ticker));
          
          const combined = [...stockDatabase.map(s => ({ ...s, source: 'yahoo' as const })), ...newInstruments];
          setAvailableStocks(combined);
          
          console.log(`Loaded ${combined.length} instruments (${stockDatabase.length} Yahoo + ${newInstruments.length} J2T)`);
        }
      } catch (error) {
        console.error('Failed to fetch J2T instruments:', error);
        // Use default Yahoo Finance stocks if J2T fails
        setAvailableStocks(stockDatabase.map(s => ({ ...s, source: 'yahoo' as const })));
      } finally {
        setLoadingInstruments(false);
      }
    };
    
    fetchJ2TInstruments();
  }, []);
  
  // Chart now handled by HeikenAshiChart component (removed chartWidth, chartHeight, chartMargin)

  // Memoized indicator calculations - recalculates when indicators or chartData change
  const calculatedIndicators = useMemo(() => {
    if (!chartData || chartData.length === 0) return [];
    
    return indicators.filter(ind => ind.enabled).map((indicator) => {
      let data: any = null;

      if (indicator.name === 'SMA') {
        const values: number[] = [];
        for (let i = 0; i < chartData.length; i++) {
          if (i < indicator.params['period'] - 1) {
            values.push(NaN);
          } else {
            const sum = chartData.slice(i - indicator.params['period'] + 1, i + 1)
              .reduce((acc, candle) => acc + candle.close, 0);
            values.push(sum / indicator.params['period']);
          }
        }
        data = { type: 'line', values };
      }

      if (indicator.name === 'EMA' || indicator.name === 'WMA') {
        const values: number[] = [];
        const multiplier = 2 / (indicator.params['period'] + 1);
        let ema = chartData[0]?.close || 0;
        
        for (let i = 0; i < chartData.length; i++) {
          if (i === 0) {
            values.push(ema);
          } else if (chartData[i]) {
            ema = (chartData[i].close - ema) * multiplier + ema;
            values.push(ema);
          }
        }
        data = { type: 'line', values };
      }

      if (indicator.name === 'RSI') {
        const values: number[] = [];
        let gains = 0;
        let losses = 0;
        
        for (let i = 0; i < chartData.length; i++) {
          if (i === 0) {
            values.push(50);
            continue;
          }
          
          if (chartData[i] && chartData[i - 1]) {
            const change = chartData[i].close - chartData[i - 1].close;
            if (change > 0) gains += change;
            else losses -= change;
          }
          
          if (i < indicator.params['period']) {
            values.push(50);
          } else {
            const avgGain = gains / indicator.params['period'];
            const avgLoss = losses / indicator.params['period'];
            const rs = avgGain / (avgLoss || 1);
            const rsi = 100 - (100 / (1 + rs));
            values.push(rsi);
            
            // Only adjust gains/losses if we have enough history
            if (i >= indicator.params['period'] && (i - indicator.params['period'] - 1) >= 0) {
              const oldChange = chartData[i - indicator.params['period']].close - chartData[i - indicator.params['period'] - 1].close;
              if (oldChange > 0) gains -= oldChange;
              else losses += oldChange;
            }
          }
        }
        data = { type: 'rsi', values };
      }

      if (indicator.name === 'Bollinger Bands') {
        const smaValues: number[] = [];
        for (let i = 0; i < chartData.length; i++) {
          if (i < indicator.params['period'] - 1) {
            smaValues.push(NaN);
          } else {
            const sum = chartData.slice(i - indicator.params['period'] + 1, i + 1)
              .reduce((acc, candle) => acc + candle.close, 0);
            smaValues.push(sum / indicator.params['period']);
          }
        }

        const upper: number[] = [];
        const lower: number[] = [];
        
        for (let i = 0; i < chartData.length; i++) {
          if (i < indicator.params['period'] - 1) {
            upper.push(NaN);
            lower.push(NaN);
          } else {
            const slice = chartData.slice(i - indicator.params['period'] + 1, i + 1);
            const mean = smaValues[i];
            const variance = slice.reduce((acc, candle) => acc + Math.pow(candle.close - mean, 2), 0) / indicator.params['period'];
            const stdDev = Math.sqrt(variance);
            upper.push(mean + stdDev * indicator.params['deviation']);
            lower.push(mean - stdDev * indicator.params['deviation']);
          }
        }
        data = { type: 'bands', upper, middle: smaValues, lower };
      }

      return { ...indicator, data };
    });
  }, [indicators, chartData]);

  useEffect(() => {
    if (selectedStock && timeframe) {
      fetchRealData();
    }
  }, [selectedStock, timeframe]);

  const fetchRealData = async () => {
    try {
      // Calculate date range based on timeframe
      const to = new Date();
      let from = new Date();
      
      switch(timeframe) {
        case '1m':
        case '5m':
        case '15m':
        case '30m':
          from.setDate(to.getDate() - 1); // 1 day for intraday
          break;
        case '1h':
        case '4h':
          from.setDate(to.getDate() - 7); // 1 week
          break;
        case '1d':
          from.setMonth(to.getMonth() - 6); // 6 months
          break;
        case '1w':
          from.setFullYear(to.getFullYear() - 2); // 2 years
          break;
        case '1M':
          from.setFullYear(to.getFullYear() - 5); // 5 years
          break;
        default:
          from.setMonth(to.getMonth() - 1); // 1 month default
      }

      const BFF_URL_BASE = process.env['BFF_URL_BASE'] || 'http://localhost:5000';
      const response = await fetch(`${BFF_URL_BASE}/api/auth/yahoofinance/historical`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ticker: selectedStock?.ticker,
          from: from.toISOString().split('T')[0],
          to: to.toISOString().split('T')[0],
          interval: timeframe
        })
      });

      if (!response.ok) {
        console.error(`API Error: ${response.status} ${response.statusText}`);
        const errorText = await response.text();
        console.error('Error details:', errorText);
        throw new Error(`Failed to fetch data: ${response.status}`);
      }

      const data = await response.json();
      
      // Convert Yahoo Finance data to Heiken Ashi format
      if (data.quotes && data.quotes.length > 0) {
        console.log(`Loaded ${data.quotes.length} candles for ${selectedStock?.ticker}`);
        const heikenAshiData = convertToHeikenAshi(data.quotes);
        setChartData(heikenAshiData);
      } else {
        console.warn('No data received, using mock data');
        setChartData(generateHeikenAshiData());
      }
    } catch (error) {
      console.error('Error fetching real data:', error);
      // Fallback to mock data if fetch fails
      setChartData(generateHeikenAshiData());
    }
  };

  const convertToHeikenAshi = (quotes: any[]) => {
    const data: Array<{ date: Date; open: number; high: number; low: number; close: number; volume: number }> = [];
    let prevHA = { open: quotes[0]?.open || 100, close: quotes[0]?.close || 100 };
    
    quotes.forEach((candle) => {
      const open = candle.open || 0;
      const high = candle.high || 0;
      const low = candle.low || 0;
      const close = candle.close || 0;
      
      // Heiken Ashi calculations
      const haClose = (open + high + low + close) / 4;
      const haOpen = (prevHA.open + prevHA.close) / 2;
      const haHigh = Math.max(high, haOpen, haClose);
      const haLow = Math.min(low, haOpen, haClose);
      
      data.push({ 
        date: new Date(candle.date),
        open: haOpen, 
        high: haHigh, 
        low: haLow, 
        close: haClose,
        volume: candle.volume || 0
      });
      
      prevHA = { open: haOpen, close: haClose };
    });
    
    return data;
  };

  const generateHeikenAshiData = () => {
    // Generate mock Heiken Ashi data
    const data: Array<{ date: Date; open: number; high: number; low: number; close: number; volume: number }> = [];
    let prevHA = { open: 100, close: 100 };
    const baseTime = new Date();
    baseTime.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 100; i++) {
      const open = Math.random() * 10 + 95;
      const high = open + Math.random() * 5;
      const low = open - Math.random() * 5;
      const close = Math.random() * 10 + 95;
      
      // Heiken Ashi calculations
      const haClose = (open + high + low + close) / 4;
      const haOpen = (prevHA.open + prevHA.close) / 2;
      const haHigh = Math.max(high, haOpen, haClose);
      const haLow = Math.min(low, haOpen, haClose);
      
      const date = new Date(baseTime.getTime() - (100 - i) * 60000);
      
      data.push({ 
        date,
        open: haOpen, 
        high: haHigh, 
        low: haLow, 
        close: haClose,
        volume: Math.floor(Math.random() * 1000000)
      });
      
      prevHA = { open: haOpen, close: haClose };
    }
    return data;
  };

  const handleStockChange = (_event: any, value: StockData | null) => {
    setSelectedStock(value);
  };

  const handleTimeframeChange = (event: SelectChangeEvent) => {
    setTimeframe(event.target.value);
  };

  const handleIndicatorToggle = (index: number) => {
    const newIndicators = [...indicators];
    newIndicators[index].enabled = !newIndicators[index].enabled;
    setIndicators(newIndicators);
  };

  const handleIndicatorParamChange = (index: number, param: string, value: number) => {
    const newIndicators = [...indicators];
    newIndicators[index].params[param] = value;
    setIndicators(newIndicators);
  };

  const handleNewIndicatorTypeChange = (event: SelectChangeEvent) => {
    const indicatorName = event.target.value;
    setSelectedIndicatorType(indicatorName);
    const template = availableIndicators.find(ind => ind.name === indicatorName);
    if (template) {
      setNewIndicatorParams({ ...template.defaultParams });
    }
  };

  const handleNewIndicatorParamChange = (param: string, value: number) => {
    setNewIndicatorParams(prev => ({ ...prev, [param]: value }));
  };

  const handleAddIndicator = () => {
    if (!selectedIndicatorType) return;
    
    const defaultColors = ['#FFA500', '#00CED1', '#FF69B4', '#32CD32', '#FFD700', '#FF6347', '#4169E1', '#DA70D6'];
    const newIndicator: Indicator = {
      id: `${selectedIndicatorType}-${Date.now()}`,
      name: selectedIndicatorType,
      enabled: true,
      params: { ...newIndicatorParams },
      color: defaultColors[indicators.length % defaultColors.length]
    };
    
    setIndicators([...indicators, newIndicator]);
    setSelectedIndicatorType('');
    setNewIndicatorParams({});
  };

  const handleRemoveIndicator = (id: string) => {
    setIndicators(indicators.filter(ind => ind.id !== id));
  };

  const handleIndicatorColorChange = (index: number, color: string) => {
    const updatedIndicators = [...indicators];
    updatedIndicators[index].color = color;
    setIndicators(updatedIndicators);
  };

  // Removed unused pan/zoom handlers since we now use react-financial-charts
  // Removed unused calculateSMA, calculateEMA, calculateRSI, calculateBollingerBands functions
  // (indicator calculations now done in useMemo calculatedIndicators)

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        type: 'spring' as const,
        stiffness: 100,
      },
    }),
  };

  return (
    <Box className="trade-advisor-container" sx={{ padding: '2rem', maxWidth: '1600px', margin: '0 auto' ,width:'100%'}}>
      <Typography variant="h4" gutterBottom sx={{ color: '#fff', marginBottom: '2rem', textAlign: 'center' }}>
        {t('pages.tradeAdvisor.title')}
      </Typography>

      <Box className="cards-horizontal-container" sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', lg: 'row' },
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Card 1: Stock Selection */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          style={{ flex: selectedStock ? '0 0 15%' : '1', minWidth: '250px' }}
        >
          <Card className="trade-card" sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
              Stock Selection
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Autocomplete
                options={availableStocks}
                getOptionLabel={(option) => `${option.ticker}${option.type ? ` (${option.type})` : ''}`}
                value={selectedStock}
                onChange={handleStockChange}
                loading={loadingInstruments}
                renderOption={(props, option) => (
                  <li {...props}>
                    <Box>
                      <Typography variant="body2">{option.ticker}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {option.companyName}
                        {option.type && ` • ${option.type}`}
                        {option.source && ` • ${option.source}`}
                      </Typography>
                    </Box>
                  </li>
                )}
                renderInput={(params) => (
                  <TextField 
                    {...params} 
                    label="Stock Ticker" 
                    variant="outlined"
                    placeholder="Search ticker..."
                  />
                )}
                sx={{ flex: 1 }}
              />
              
              <TextField
                label="Company Name"
                value={selectedStock?.companyName || ''}
                variant="outlined"
                fullWidth
                InputProps={{
                  readOnly: true,
                }}
                disabled={!selectedStock}
              />

              <FormControl fullWidth>
                <InputLabel>Timeframe</InputLabel>
                <Select
                  value={timeframe}
                  label="Timeframe"
                  onChange={handleTimeframeChange}
                >
                  {timeframes.map((tf) => (
                    <MenuItem key={tf.value} value={tf.value}>
                      {tf.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

        {/* Card 2: Heiken Ashi Chart */}
        {selectedStock && (
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            style={{ flex: '1', minWidth: '400px' }}
          >
            <Card className="trade-card" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
                Heiken Ashi Chart - {selectedStock.ticker} ({timeframe})
              </Typography>
              
              <Box 
                sx={{ 
                  width: '100%', 
                  height: { xs: '300px', sm: '400px', lg: '500px', xl: '600px' },
                  minHeight: '300px',
                }}
              >
                <HeikenAshiChart 
                  data={chartData}
                  indicators={calculatedIndicators}
                  width={1000}
                  height={500}
                />
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      )}
      </Box>

      {/* Card 3: Indicator Selection */}
      {selectedStock && (
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <Card className="trade-card">
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
                Technical Indicators
              </Typography>
              
              {/* Add New Indicator Section */}
              <Box sx={{ marginBottom: '2rem', padding: '1.5rem', borderRadius: '8px', background: 'rgba(103, 126, 234, 0.08)' }}>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, marginBottom: '1rem' }}>
                  Add New Indicator
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Select Indicator</InputLabel>
                    <Select
                      value={selectedIndicatorType}
                      label="Select Indicator"
                      onChange={handleNewIndicatorTypeChange}
                    >
                      {availableIndicators.map((indicator) => (
                        <MenuItem key={indicator.name} value={indicator.name}>
                          {indicator.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {selectedIndicatorType && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {Object.keys(newIndicatorParams).map((param) => {
                        const template = availableIndicators.find(ind => ind.name === selectedIndicatorType);
                        const range = template?.paramRanges[param] || { min: 1, max: 100 };
                        
                        return (
                          <Box key={param}>
                            <Typography variant="caption" gutterBottom>
                              {param.charAt(0).toUpperCase() + param.slice(1)}: {newIndicatorParams[param]?.toFixed(2) || 0}
                            </Typography>
                            <Slider
                              value={newIndicatorParams[param] || 0}
                              onChange={(_e, value) => handleNewIndicatorParamChange(param, value as number)}
                              min={range.min}
                              max={range.max}
                              step={param === 'acceleration' || param === 'maximum' ? 0.01 : 1}
                              valueLabelDisplay="auto"
                              size="small"
                            />
                          </Box>
                        );
                      })}
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleAddIndicator}
                        sx={{ alignSelf: 'flex-start' }}
                      >
                        Add Indicator
                      </Button>
                    </Box>
                  )}
                </Box>
              </Box>

              <Divider sx={{ marginBottom: '1.5rem' }} />

              {/* Active Indicators List */}
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, marginBottom: '1rem' }}>
                Active Indicators ({indicators.length})
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {indicators.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#666', fontStyle: 'italic', textAlign: 'center', padding: '2rem' }}>
                    No indicators added yet. Select an indicator above to get started.
                  </Typography>
                ) : (
                  indicators.map((indicator, index) => {
                    const template = availableIndicators.find(ind => ind.name === indicator.name);
                    
                    return (
                      <Box key={indicator.id} className="indicator-item">
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={indicator.enabled}
                                  onChange={() => handleIndicatorToggle(index)}
                                  color="primary"
                                />
                              }
                              label={<Typography variant="body2" fontWeight={600}>{indicator.name}</Typography>}
                            />
                            <Box 
                              sx={{ 
                                width: '20px', 
                                height: '20px', 
                                borderRadius: '50%', 
                                backgroundColor: indicator.color || '#FFA500',
                                border: '2px solid rgba(0,0,0,0.2)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                                cursor: 'pointer'
                              }}
                              title={`Color: ${indicator.color || '#FFA500'}`}
                            />
                          </Box>
                          <IconButton 
                            size="small" 
                            color="error"
                            onClick={() => handleRemoveIndicator(indicator.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        
                        <Box sx={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
                          {/* Color Picker - Always visible */}
                          <Box sx={{ marginBottom: '1rem' }}>
                            <Typography variant="caption" gutterBottom display="block">
                              {t('tradeadvisor.color', 'Line Color')}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              <input
                                type="color"
                                value={indicator.color || '#FFA500'}
                                onChange={(e) => handleIndicatorColorChange(index, e.target.value)}
                                style={{
                                  width: '50px',
                                  height: '30px',
                                  border: '2px solid #ccc',
                                  borderRadius: '4px',
                                  cursor: 'pointer'
                                }}
                              />
                              <Typography variant="caption" sx={{ color: indicator.color || '#FFA500', fontFamily: 'monospace' }}>
                                {indicator.color || '#FFA500'}
                              </Typography>
                            </Box>
                          </Box>
                          
                          {indicator.enabled && (
                            <Box>
                              {template && Object.keys(template.defaultParams).map((param) => {
                              const range = template.paramRanges[param] || { min: 1, max: 100 };
                              const value = indicator.params[param] !== undefined ? indicator.params[param] : template.defaultParams[param];
                              
                              return (
                                <Box key={param} sx={{ marginBottom: '1rem' }}>
                                  <Typography variant="caption" gutterBottom>
                                    {param.charAt(0).toUpperCase() + param.slice(1)}: {value?.toFixed(param === 'acceleration' || param === 'maximum' ? 2 : 0) || 0}
                                  </Typography>
                                  <Slider
                                    value={value}
                                    onChange={(_e, newValue) => handleIndicatorParamChange(index, param, newValue as number)}
                                    min={range.min}
                                    max={range.max}
                                    step={param === 'acceleration' || param === 'maximum' ? 0.01 : 1}
                                    valueLabelDisplay="auto"
                                    size="small"
                                    sx={{ maxWidth: '400px' }}
                                  />
                                </Box>
                              );
                            })}
                            </Box>
                          )}
                        </Box>
                      </Box>
                    );
                  })
                )}
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </Box>
  );
}

export default TradeAdvisor;