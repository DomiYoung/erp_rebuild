/*
 * @Author: yangtao yangtao@shjinjia.com.cn
 * @Date: 2024-03-26 13:15:39
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-03-27 17:45:47
 * @FilePath: \oak\src\store\modules\routerMap\views\platformRecharge.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 推广加热
const map = {
  SystemAccountModuleList: () => import('@/views/platformRecharge/SystemAccount/index'), // 系统平台列表
  SystemAccountModuleDetail: () => import('@/views/platformRecharge/SystemAccount/Detail'), // 系统平台详情
  PlatformAccountModuleList: () => import('@/views/platformRecharge/PlatformAccount/index'), // 系统平台列表
  PlatformAccountModuleDetail: () => import('@/views/platformRecharge/PlatformAccount/Detail'), // 系统平台详情
  AdvertisingToolsModuleList: () => import('@/views/platformRecharge/AdvertisingTools/index'), // 系统平台列表
  AdvertisingToolsModuleDetail: () => import('@/views/platformRecharge/AdvertisingTools/Detail'), // 系统平台详情
  ExpenseApplicationModuleList: () => import('@/views/platformRecharge/ExpenseApplication/index'), // 费用申请详情
  ExpenseApplicationModuleDetail: () => import('@/views/platformRecharge/ExpenseApplication/Detail'), // 费用申请详情
  ExpenseApplicationDetailModuleList: () => import('@/views/platformRecharge/ExpenseApplicationDetail/index'),
  CreatePlatformPaymentOrder: () => import('@/views/finance/components/CreatePayment'), // 新建费用付款单
  RechargeAccountAdjustmentFormDetail: () => import('@/views/platformRecharge/BalanceAdjustmentModule/Detail'), // 充值账户调整详情
  PlatformBalanceCheckMoudel: () => import('@/views/platformRecharge/PlatformBalanceCheckMoudel'), // 系统账户余额对账单
  PlatformBalanceCheckMoudelDetail: () => import('@/views/platformRecharge/PlatformBalanceCheckMoudel/Detail'), // 系统账户余额对账单
  TempConsumeModuleDetail: () => import('@/views/platformRecharge/TempConsumeModule/Detail'),
  TempConsumeModuleList: () => import('@/views/platformRecharge/TempConsumeModule/index'),
  PlatformFlowMoudelList: () => import('@/views/platformRecharge/PlatformFlowMoudel/index'), // 平台流水列表
  CelebTempInvoiceSettlementList: () => import('@/views/platformRecharge/CelebTempInvoiceSettlementModule/index'), // 平台流水列表
  CelebTempInvoiceSettlementDetail: () => import('@/views/platformRecharge/CelebTempInvoiceSettlementModule/Detail'), // 平台流水详情
}

export default map
