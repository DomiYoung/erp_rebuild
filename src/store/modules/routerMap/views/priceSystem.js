const map = {
  // 价格中心
  SalesSuggestRetailPriceDetail: () => import('@/views/priceSystem/SalesSuggestRetailPrice/Detail.vue'), // 建议零售价
  SalesSuggestRetailPriceRecord: () => import('@/views/priceSystem/SalesSuggestRetailPrice/SalesSuggestRetailPriceRecord.vue'), // 建议零售价明细查询
  RetailPriceRecord: () => import('@/views/priceSystem/SalesRetailPrice/RetailPriceRecord.vue'), // 零售价查询
  SalesRetailPriceDetail: () => import('@/views/priceSystem/SalesRetailPrice/Detail.vue'), // 零售
  SalesRetailPriceRecord: () => import('@/views/priceSystem/SalesRetailPrice/SalesRetailPriceRecord.vue'), // 零售价明细查询
  RetailPriceWarningDetail: () => import('@/views/priceSystem/RetailPriceWarning/Detail.vue'), // 预警价
  RetailPriceWarningRecord: () => import('@/views/priceSystem/RetailPriceWarning/RetailPriceWarningRecord.vue'), // 预警价查询
  DaboClassWarningDetail: () => import('@/views/priceSystem/DaboClassWarning/Detail.vue'), // 大博类预警价
  DaboClassWarningRecord: () => import('@/views/priceSystem/DaboClassWarning/DaboClassWarningRecord.vue'), // 大博类预警价查询
  // 客户分类，客户等级
  SalesCustomerLevel: () => import('@/views/priceSystem/SalesCustomerLevel/index.vue'), // 客户分类，客户等级
  SalesCustomerCategory: () => import('@/views/priceSystem/SalesCustomerCategory/index.vue'),
  // 商品可售设置
  SalesCanSellerGood: () => import('@/views/priceSystem/SalesCanSellerGood/Detail.vue'), // 商品可售设置
  // 品牌折扣
  SalesBrandDiscount: () => import('@/views/priceSystem/SalesBrandDiscount/Detail.vue'), // 品牌折扣
  SalesBrandDiscountRecord: () => import('@/views/priceSystem/SalesBrandDiscount/SalesBrandDiscountRecord.vue'), // 品牌折扣查询
  // 商品供货价
  SalesGoodsSupplyPrice: () => import('@/views/priceSystem/SalesGoodsSupplyPrice/Detail.vue'), // 商品供货价
  SalesGoodsSupplyPriceRecord: () => import('@/views/priceSystem/SalesGoodsSupplyPrice/SalesGoodsSupplyPriceRecord.vue'), // 商品供货价明细查询
  // 客户类型
  FxSellerModule: () => import('@/views/priceSystem/FxSellerModule/Detail.vue'), // 客户类型
  // 供货价销售
  SalesGoodsSupplySearch: () => import('@/views/priceSystem/SalesGoodsSupplyPrice/GoodsSupplyPriceRecord'), // 供货价销售
  // 促销价格
  SalesPromoteActivity: () => import('@/views/priceSystem/SalesPromoteActivity/Detail.vue'), // 促销价格
  // 促销管理
  SalesPromoteActivityRecord: () => import('@/views/priceSystem/SalesPromoteActivity/SalesPromoteActivityRecord.vue') // 促销管理
}

export default map
