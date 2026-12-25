// The shapes of the /api/dashboard and /api/dashboard/status responses.
export type CacheStatus = {
	symbol: string;
	status: 'cached' | 'fetched' | 'skipped' | 'error';
	lastFetchAt?: string;
	rowCount: number;
	error?: string;
};

export type PriceHistoryReadiness = {
	symbol: string;
	state: 'ready' | 'missing' | 'refreshing' | 'blocked';
	status?: CacheStatus['status'];
	lastFetchAt?: string;
	rowCount: number;
	error?: string;
};

export type PriceHistoryRun = {
	startedAt: string;
	currentSymbol?: string;
	completedSymbols: string[];
	remainingSymbols: string[];
};

export type OptionSide = 'long' | 'short';

export type OptionKind = 'call' | 'put';

export type Horizon = { key: string; label: string; months: number };

export type CsvTransactionRow = {
	id: string;
	file: string;
	line: number;
	date?: string;
	rawDate: string;
	action: string;
	symbol: string;
	description: string;
	quantity?: number;
	price?: number;
	fees?: number;
	amount?: number;
	assetType: 'stock' | 'option' | 'cash' | 'transfer' | 'other';
	underlyingSymbol?: string;
	optionKind?: OptionKind;
	expirationDate?: string;
	strike?: number;
	filterSymbol?: string;
	openPosition?: boolean;
	assumedCloseDate?: string;
	pricedDate?: string;
	analysis?: TradeRow;
};

export type Match = {
	buyId: string;
	buyDate: string;
	quantity: number;
	costBasis: number;
	proceeds?: number;
	returnBasis?: number;
};

export type MatchedTrade = {
	id: string;
	assetType: 'stock' | 'option';
	date: string;
	action: string;
	symbol: string;
	underlyingSymbol?: string;
	description: string;
	quantity: number;
	matchedQuantity: number;
	unmatchedQuantity: number;
	soldPrice: number;
	proceeds: number;
	matchedProceeds?: number;
	costBasis?: number;
	actualPnl?: number;
	actualReturnPct?: number;
	earliestBuyDate?: string;
	latestBuyDate?: string;
	holdingDays?: number;
	optionSide?: OptionSide;
	optionKind?: OptionKind;
	expirationDate?: string;
	strike?: number;
	openPosition?: boolean;
	assumedCloseDate?: string;
	pricedDate?: string;
	matches: Match[];
};

export type ComparisonMetric = {
	targetDate: string;
	price: number;
	pnl: number;
	returnPct: number;
	deltaPnl: number;
	deltaReturnPct: number;
	taxAmount: number;
	shortTermGain: boolean;
};

export type TradeRow = MatchedTrade & {
	grossActualPnl?: number;
	taxAmount?: number;
	shortTermGain: boolean;
	marketPnl?: number;
	marketReturnPct?: number;
	later: Record<string, ComparisonMetric | null>;
	earlier: Record<string, ComparisonMetric | null>;
};

export type DashboardSummary = {
	tradeCount: number;
	analyzedTradeCount: number;
	totalCostBasis: number;
	actualPnl: number;
	actualReturnPct?: number;
	marketPnl?: number;
	marketReturnPct?: number;
	beatMarket?: boolean;
	beatMarketBy?: number;
	timingVerdict: 'earlier' | 'later' | 'actual' | 'insufficient';
	timingDeltaPnl?: number;
	timingDeltaReturnPct?: number;
	earlierAverageDeltaPnl?: number;
	laterAverageDeltaPnl?: number;
};

export type OptionSummary = {
	tradeCount: number;
	analyzedTradeCount: number;
	winners: number;
	losers: number;
	flat: number;
	longTrades: number;
	shortTrades: number;
	callTrades: number;
	putTrades: number;
	totalCostBasis: number;
	grossPnl: number;
	taxAmount: number;
	netPnl: number;
	returnPct?: number;
	winRate?: number;
	positive?: boolean;
};

export type TotalSummary = {
	analyzedTradeCount: number;
	totalCostBasis: number;
	grossPnl: number;
	taxAmount: number;
	netPnl: number;
	returnPct?: number;
	positive?: boolean;
};

export type ChartPoint = {
	date: string;
	actualReturnPct: number;
	marketReturnPct: number;
};

export type DashboardResponse = {
	ok: true;
	generatedAt: string;
	csvFiles: string[];
	symbols: string[];
	selectedSymbols: string[];
	marketSymbol: string;
	taxes: TaxSettings;
	cache: CacheStatus[];
	summary: DashboardSummary;
	optionSummary: OptionSummary;
	totalSummary: TotalSummary;
	chart: ChartPoint[];
	trades: TradeRow[];
	transactions: CsvTransactionRow[];
	horizons: readonly Horizon[];
};

export type DashboardStatusResponse = {
	ok: true;
	generatedAt: string;
	csvFiles: string[];
	symbols: string[];
	selectedSymbols: string[];
	marketSymbol: string;
	requiredSymbols: string[];
	priceData: PriceHistoryReadiness[];
	activeFetch?: PriceHistoryRun;
	readyCount: number;
	totalCount: number;
	missingSymbols: string[];
	refreshingSymbols: string[];
	blockedSymbols: PriceHistoryReadiness[];
	tasks: string[];
	done: boolean;
	canFetch: boolean;
};

export type TaxSettings = {
	enabled: boolean;
	shortTermRate: number;
	longTermRate: number;
};
