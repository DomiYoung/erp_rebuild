import request from '@/utils/request'

// 获取红人信息
export function GetInternetCelebrityList(data) {
  return request({
    url: 'BrandPromotion/GetInternetCelebrityList',
    method: 'get',
    params: data
  })
}

// 获取红人平台信息
export function GetPlateformInfoById(data) {
  return request({
    url: 'BrandPromotion/GetPlateformInfoById',
    method: 'get',
    params: data
  })
}

// 获取红人合作信息
export function GetWorkListById(data) {
  return request({
    url: 'BrandPromotion/GetWorkListById',
    method: 'get',
    params: data
  })
}

// 基础信息新增
export function InterUpdateCelebrityInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateCelebrityInfo',
    method: 'post',
    data: data
  })
}

// 平台信息新增编辑
export function InterUpdatePlatformInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateCelebrityPlatformInfo',
    method: 'post',
    data: data
  })
}

// 获取品牌推广列表
export function GetBrandPromotionList(data) {
  return request({
    url: 'BrandPromotion/GetBrandPromotionList',
    method: 'get',
    params: data
  })
}

// 维护品牌推广信息
export function UpdateBrandPromotionInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateBrandPromotionInfo',
    method: 'post',
    data: data
  })
}

// 获取媒介推广记录
export function GetPromotionApplyList(data) {
  return request({
    url: 'BrandPromotion/GetPromotionApplyList',
    method: 'get',
    params: data
  })
}

// 创建品牌推广申请
export function CreatePromotionApply(data) {
  return request({
    url: 'BrandPromotion/CreatePromotionApply',
    method: 'post',
    data: data
  })
}

// 审核品牌推广申请
export function AuditPromotionApply(data) {
  return request({
    url: 'BrandPromotion/AuditPromotionApply',
    method: 'post',
    data: data
  })
}

// 按条件检索红人
export function GetCelebrityListByBrand(data) {
  return request({
    url: 'BrandPromotion/GetCelebrityListByBrand',
    method: 'get',
    params: data
  })
}

// 合作效果评论
export function UpdatePromotionEffec(data) {
  return request({
    url: 'BrandPromotion/UpdatePromotionEffec',
    method: 'post',
    data: data
  })
}

// 品牌推广信息的基础信息列表
export function GetBrandBaseInfo(data) {
  return request({
    url: 'BrandPromotion/GetBrandBaseInfo',
    method: 'get',
    params: data
  })
}

// 品牌推广基础信息新增编辑
export function UpdateBrandBaseInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateBrandBaseInfo',
    method: 'post',
    data: data
  })
}

// kol审核列表
export function GetCelebrityByApplyId(data) {
  return request({
    url: 'BrandPromotion/GetCelebrityByApplyId',
    method: 'get',
    params: data
  })
}
// kol审核新增编辑确定
export function UpdateCelebrityToApply(data) {
  return request({
    url: 'BrandPromotion/UpdateCelebrityToApply',
    method: 'post',
    data: data
  })
}

// kol审核驳回接口
export function AuditOneInPromotionApply(data) {
  return request({
    url: 'BrandPromotion/AuditOneInPromotionApply',
    method: 'post',
    data: data
  })
}
export function GetCelebrityByNick(data) {
  return request({
    url: 'BrandPromotion/GetCelebrityByNick',
    method: 'get',
    params: data
  })
}
// 获取品牌推广计划的品牌的值
export function GetUseableBrand(data) {
  return request({
    url: 'BrandPromotion/GetUseableBrand',
    method: 'get',
    params: data
  })
}

// 获取红人下拉列表
export function GetUseableKOL(data) {
  return request({
    url: 'BrandPromotion/GetUseableKOL',
    method: 'get',
    params: data
  })
}
// 主管，品牌经理，老板list日志
export function GetAuditHistoryList(data) {
  return request({
    url: 'BrandPromotion/GetAuditHistoryList',
    method: 'get',
    params: data
  })
}
// 公司option接口
export function GetKolCompanyList(data) {
  return request({
    url: 'BrandPromotion/GetKolCompanyList',
    method: 'get',
    params: data
  })
}
// 单个kol 审核日志
export function GetOperationHistoryList(data) {
  return request({
    url: 'BrandPromotion/GetOperationHistoryList',
    method: 'get',
    params: data
  })
}
// 广告一览新增编辑删除得接口
export function UpdateKolCompany(data) {
  return request({
    url: 'BrandPromotion/UpdateKolCompany',
    method: 'post',
    data: data
  })
}
// 适合品牌接口
export function GetInnerBranddList(data) {
  return request({
    url: 'BrandPromotion/GetInnerBrandList',
    method: 'get',
    params: data
  })
}
// 红人基础根据平台和粉丝数带出阶级
export function GetLevelByPlatFans(data) {
  return request({
    url: 'BrandPromotion/GetLevelByPlatFans',
    method: 'get',
    params: data
  })
}
// 报价信息列表接口
export function GetPlateformQuoteList(data) {
  return request({
    url: 'BrandPromotion/GetPlateformQuoteList',
    method: 'get',
    params: data
  })
}
// 根据平台拿到阶级接口
export function GetLvListByPlat(data) {
  return request({
    url: 'BrandPromotion/GetLvListByPlat',
    method: 'get',
    params: data
  })
}
// 暴击信息新增编辑删除接口
export function UpdatePlateformQuoteInfo(data) {
  return request({
    url: 'BrandPromotion/UpdatePlateformQuoteInfo',
    method: 'post',
    data: data
  })
}
// 推广计划中点击推广完成
export function FinishWorkById(data) {
  return request({
    url: 'BrandPromotion/FinishWorkById',
    method: 'post',
    data: data
  })
}
// 品牌推广的阶级分类列表
export function GetBudgetRatioListByCondition(data) {
  return request({
    url: 'BrandPromotion/GetBudgetRatioListByCondition',
    method: 'get',
    params: data
  })
}
// 品牌推广的阶级分类修改
export function UpdateBudgetRatioInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateBudgetRatioInfo',
    method: 'post',
    data: data
  })
}
// 粉丝折线图
export function GetPlateFollows(data) {
  return request({
    url: 'BrandPromotion/GetPlateFollows',
    method: 'get',
    params: data
  })
}
// 更改年月
export function ChangeMonthToNewApply(data) {
  return request({
    url: 'BrandPromotion/ChangeMonthToNewApply',
    method: 'post',
    data: data
  })
}
// 新增沟通记录
export function AddBdTalkRecord(data) {
  return request({
    url: 'BrandPromotion/AddBdTalkRecord',
    method: 'post',
    data: data
  })
}
// 微博数据抓取新增编辑
export function AddWeiboInstanceData(data) {
  return request({
    url: 'Weibo/AddWeiboInstanceData',
    method: 'post',
    data: data
  })
}
// 微博数据抓取列表
export function GetWeiboInstanceData(data) {
  return request({
    url: 'Weibo/GetWeiboInstanceData',
    method: 'get',
    params: data
  })
}
// 微博数据抓取详细
export function GetWeiboInstanceAllDetailData(data) {
  return request({
    url: 'Weibo/GetWeiboInstanceAllDetailData',
    method: 'get',
    params: data
  })
}
// 广告置换GetAllHrInfo
export function GetAllHrInfo(data) {
  return request({
    url: 'HrAdReplace/GetAllHrInfo',
    method: 'get',
    params: data
  })
}
// 广告置换列表查询的接口
export function GetAdReplaceListByCondition(data) {
  return request({
    url: 'HrAdReplace/GetAdReplaceListByCondition',
    method: 'get',
    params: data
  })
}
// 广告置换商品名称模糊查询
export function GetGoodsByName(data) {
  return request({
    url: 'HrAdReplace/GetGoodsByName',
    method: 'get',
    params: data
  })
}
// 广告置换新增确定、
export function AddAdReplaceRecord(data) {
  return request({
    url: 'HrAdReplace/AddAdReplaceRecord',
    method: 'post',
    data: data
  })
}
// 广告置换编辑回显的接口
export function GetAdReplaceDetailById(data) {
  return request({
    url: 'HrAdReplace/GetAdReplaceDetailById',
    method: 'get',
    params: data
  })
}
// 广告置换编辑确定的接口
export function EditAdReplaceRecord(data) {
  return request({
    url: 'HrAdReplace/EditAdReplaceRecord',
    method: 'post',
    data: data
  })
}
// 广告置换根据订单号获取订单详情
export function GetTradeInfoByTradeNo(data) {
  return request({
    url: 'HrAdReplace/GetTradeInfoByTradeNo',
    method: 'get',
    params: data
  })
}
// 广告置换删除
export function DelAdReplaceRecord(data) {
  return request({
    url: 'HrAdReplace/DelAdReplaceRecord',
    method: 'post',
    data: data
  })
}
// 广告置换订单导入
export function ImportTrade(data) {
  return request({
    url: 'HrAdReplace/ImportTrade',
    method: 'post',
    data: data
  })
}
// 广告置换新增平台信息
export function EditAdReplacePlatform(data) {
  return request({
    url: 'HrAdReplace/EditAdReplacePlatform',
    method: 'post',
    data: data
  })
}
// 广告置换查询平台信息
export function GetReleasePlatformById(data) {
  return request({
    url: 'HrAdReplace/GetReleasePlatformById',
    method: 'get',
    params: data
  })
}

// 微博可投粉丝数
export function GetFollowersCountByCondition(data) {
  return request({
    url: 'BrandPromotion/GetFollowersCountByCondition',
    method: 'get',
    params: data
  })
}
// 审核
export function AuditMultiInPromotionApply(data) {
  return request({
    url: 'BrandPromotion/AuditMultiInPromotionApply',
    method: 'post',
    data: data
  })
}
//! 广告结算系统
export function GetAdsAccountList(data) {
  return request({
    url: 'HongrenAds/GetAdsAccountList',
    method: 'post',
    data: data
  })
}
// 计算
export function CalculateHrBalance(data) {
  return request({
    url: 'HongrenAds/CalculateHrBalance',
    method: 'get',
    params: data
  })
}
// 编辑回显
export function GetAdsAccountDetail(data) {
  return request({
    url: 'HongrenAds/GetAdsAccountDetail',
    method: 'get',
    params: data
  })
}
export function SaveAdsAccount(data) {
  return request({
    url: 'HongrenAds/SaveAdsAccount',
    method: 'post',
    data: data
  })
}
// 红人参数设置
export function GetHrParmList(data) {
  return request({
    url: 'HongrenAds/GetHrParmList',
    method: 'get',
    params: data
  })
}
export function GetHrParmDetail(data) {
  return request({
    url: 'HongrenAds/GetHrParmDetail',
    method: 'get',
    params: data
  })
}
export function SaveHrParams(data) {
  return request({
    url: 'HongrenAds/SaveHrParams',
    method: 'post',
    data: data
  })
}
// 广告供应商删除接口
export function DeleteKolCompany(data) {
  return request({
    url: 'BrandPromotion/DeleteKolCompany',
    method: 'post',
    data: data
  })
}
// 广告供应商编辑回显
export function KolCompanyDetail(data) {
  return request({
    url: 'BrandPromotion/KolCompanyDetail',
    method: 'get',
    params: data
  })
}
export function AuditKolCompany(data) {
  return request({
    url: 'BrandPromotion/AuditKolCompany',
    method: 'post',
    data: data
  })
}
// 取消授信
export function CancelVendorCredit(data) {
  return request({
    url: 'hr/VendorCredit/CancelVendorCredit',
    method: 'post',
    data: data
  })
}
// 红人机构信息查询
export function GetHrOrganList(data) {
  return request({
    url: 'HongrenAds/GetHrOrganList',
    method: 'get',
    params: data
  })
}
// 红人机构信息编辑回显
export function EditHrOrgan(data) {
  return request({
    url: 'HongrenAds/EditHrOrgan',
    method: 'get',
    params: data
  })
}
// 红人机构信息保存
export function SaveHrOrgan(data) {
  return request({
    url: 'HongrenAds/SaveHrOrgan',
    method: 'post',
    data: data
  })
}
// 红人机构信息删除
export function DelHrOrgan(data) {
  return request({
    url: 'HongrenAds/DelHrOrgan',
    method: 'post',
    data: data
  })
}
// 生成付款申请回显接口
export function RequestPaymentForm(data) {
  return request({
    url: 'FinancialProcess/RequestPaymentForm',
    method: 'get',
    params: data
  })
}
// 生成付款申请保存接口
export function SavePaymentRequest(data) {
  return request({
    url: 'FinancialProcess/SavePaymentRequest',
    method: 'post',
    data: data
  })
}
//! 认领列表接口
export function GetAdsPaymentReceiveList(data) {
  return request({
    url: 'HongrenAds/GetAdsPaymentReceiveList',
    method: 'get',
    params: data
  })
}
//! 认领保存
export function ConfirmReceive(data) {
  return request({
    url: 'HongrenAds/ConfirmReceive',
    method: 'post',
    data: data
  })
}
//! 认领导出按钮
export function ExportPaymentReceiveList(data) {
  return request({
    url: 'HongrenAds/ExportPaymentReceiveList',
    method: 'get',
    params: data
  })
}
// 红人机构审核
export function AuditHrOrgan(data) {
  return request({
    url: 'HongrenAds/AuditHrOrgan',
    method: 'post',
    data: data
  })
}
// 详情付款和收款
export function GetReciptsAndPaymentDetails(data) {
  return request({
    url: 'HongrenAds/GetReciptsAndPaymentDetails',
    method: 'get',
    params: data
  })
}
// 删除仅仅限于广告主管

export function DeleteAdsAccount(data) {
  return request({
    url: 'HongrenAds/DeleteAdsAccount',
    method: 'post',
    data: data
  })
}
export function ReleaseAdsAccount(data) {
  return request({
    url: 'HongrenAds/ReleaseAdsAccount',
    method: 'post',
    data: data
  })
}
export function ExportAdsInfo(data) {
  return request({
    url: 'HongrenAds/ExportAdsInfo',
    method: 'post',
    data: data
  })
}
// 推广申请的导出按钮
export function ExportAuditHistory(data) {
  return request({
    url: 'BrandPromotion/ExportAuditHistory',
    method: 'get',
    params: data
  })
}
//! 红人机构列表接口
export function GetCelebrityCompanyList(data) {
  return request({
    url: 'HongrenAds/GetCelebrityCompanyList',
    method: 'get',
    params: data
  })
}
//! 红人机构回显接口
export function CelebrityCompanyDetail(data) {
  return request({
    url: 'HongrenAds/CelebrityCompanyDetail',
    method: 'get',
    params: data
  })
}
//! 红人机构保存接口
export function SaveCelebrityCompany(data) {
  return request({
    url: 'HongrenAds/SaveCelebrityCompany',
    method: 'post',
    data: data
  })
}
//! 红人机构审核接口
export function AuditCelebrityCompany(data) {
  return request({
    url: 'HongrenAds/AuditCelebrityCompany',
    method: 'post',
    data: data
  })
}
// ！红人机构删除
export function DeleteCelebrityCompany(data) {
  return request({
    url: 'HongrenAds/DeleteCelebrityCompany',
    method: 'post',
    data: data
  })
}
// 红人月结查询接口
export function GetHrMonthListByCondition(data) {
  return request({
    url: 'HongrenAds/GetHrMonthListByCondition',
    method: 'get',
    params: data
  })
}
// 导出
export function ExportAdsMonthInfo(data) {
  return request({
    url: 'HongrenAds/ExportAdsMonthInfo',
    method: 'get',
    params: data
  })
}
// 取消验收
export function CancleReleaseAdsAccount(data) {
  return request({
    url: 'HongrenAds/CancleReleaseAdsAccount',
    method: 'post',
    data: data
  })
}
// 校验合同号是否有效
export function CheckContractNo(data) {
  return request({
    url: 'HongrenAds/CheckContractNo',
    method: 'get',
    params: data
  })
}
// 校验打款人和客户名称是否一致
export function CheckReceiveDelegateAgreement(data) {
  return request({
    url: 'HongrenAds/CheckReceiveDelegateAgreement',
    method: 'post',
    data
  })
}
// 上传委托协议确定
export function UploadDelegateAgreement(data) {
  return request({
    url: 'HongrenAds/UploadDelegateAgreement',
    method: 'post',
    data: data
  })
}
// 上传合同号
export function UpdateContractNo(data) {
  return request({
    url: 'HongrenAds/UpdateContractNo',
    method: 'post',
    data: data
  })
}
// 取消收款认领操作
export function CancelReceive(data) {
  return request({
    url: 'HongrenAds/CancelReceive',
    method: 'post',
    data: data
  })
}
// 导出
export function ExportWorkList(data) {
  return request({
    url: 'BrandPromotion/ExportWorkList',
    method: 'get',
    params: data
  })
}
// 微博B站列表
export function GetCelebrityList(data) {
  return request({
    url: 'SocialPlatform/GetCelebrityList',
    method: 'get',
    params: data
  })
}
export function SaveCelebrityPlatform(data) {
  return request({
    url: 'SocialPlatform/SaveCelebrityPlatform',
    method: 'post',
    data: data
  })
}
// 微博图标刷新
export function AnalysisWbComment(data) {
  return request({
    url: 'SocialPlatform/AnalysisWbComment',
    method: 'get',
    params: data
  })
}
// 获取B站微博所有的红人
export function GetAllCelebrity(data) {
  return request({
    url: 'SocialPlatform/GetAllCelebrity',
    method: 'get',
    params: data
  })
}
// 获取曲线图
export function GetPlatformDataByCondition(data) {
  return request({
    url: 'SocialPlatform/GetPlatformDataByCondition',
    method: 'get',
    params: data
  })
}
// 取消广告审核
export function CancelAuditOneInPromotionApply(data) {
  return request({
    url: 'BrandPromotion/CancelAuditOneInPromotionApply',
    method: 'post',
    data: data
  })
}
// 无需认领POST
export function NoneedReceive(data) {
  return request({
    url: 'HongrenAds/NoneedReceive',
    method: 'post',
    data: data
  })
}
// 根据红人id获取直播效果信息
export function GetCelebrityById(data) {
  return request({
    url: 'BrandPromotion/GetCelebrityById',
    method: 'get',
    params: data
  })
}
// 获取直播基础信息
export function GetWorkResultById(data) {
  return request({
    url: 'BrandPromotion/GetWorkResultById',
    method: 'get',
    params: data
  })
}
//
export function UpdateWorkResultForLiveToApply(data) {
  return request({
    url: 'BrandPromotion/UpdateWorkResultForLiveToApply',
    method: 'post',
    data: data
  })
}
// 红人评论直播效果回显
export function GetCommentInfo(data) {
  return request({
    url: 'BrandPromotion/GetCommentInfo',
    method: 'get',
    params: data
  })
}
// 保存
export function UpdateCommentInfo(data) {
  return request({
    url: 'BrandPromotion/UpdateCommentInfo',
    method: 'post',
    data: data
  })
}
// 根据平台信息获取粉丝数
export function GetFansCountByIdAndPlatform(data) {
  return request({
    url: 'BrandPromotion/GetFansCountByIdAndPlatform',
    method: 'get',
    params: data
  })
}
// 直播效果列表
export function GetAllCommentInfo(data) {
  return request({
    url: 'BrandPromotion/GetAllCommentInfo',
    method: 'get',
    params: data
  })
}
// 导出
export function ExportAllCommentInfo(data) {
  return request({
    url: 'BrandPromotion/ExportAllCommentInfo',
    method: 'get',
    params: data
  })
}
// 获取品牌
export function GetBrandInfo(data) {
  return request({
    url: 'HongrenAds/GetAdBrandList',
    method: 'get',
    params: data
  })
}

// 广告品牌设置  获取品牌信息列表(分页)get
export function getBrandinformationlist(data) {
  return request({
    url: 'HongrenAds/GetAdBrandPageList',
    method: 'get',
    params: data
  })
}
// 品牌编码合并
export function postBrandcodemerging(data) {
  return request({
    url: 'HongrenAds/MergeAdBrand',
    method: 'post',
    data: data
  })
}
// 保存品牌信息
export function postKeepbrandinformation(data) {
  return request({
    url: 'HongrenAds/SaveAdBrand',
    method: 'post',
    data: data
  })
}
// 修改品牌信息
export function postModifybrandinformation(data) {
  return request({
    url: 'HongrenAds/ModifyAdBrand',
    method: 'post',
    data: data
  })
}
// 删除品牌信息
export function postDeletebrandinformation(data) {
  return request({
    url: 'HongrenAds/CancelAdBrand',
    method: 'post',
    data: data
  })
}
// 获取品牌编码是否合并状态  Brandcodemergestatus
export function getBrandcodemergestatus(data) {
  return request({
    url: 'HongrenAds/GetMergeAdBrand',
    method: 'get',
    params: data
  })
}

// 收款公司
export function GetHongrenCompany(data) {
  return request({
    url: 'HongrenAds/GetHongrenCompany',
    method: 'get',
    params: data
  })
}
// 收款银行
export function GetHongrenBank(data) {
  return request({
    url: 'HongrenAds/GetHongrenBank',
    method: 'get',
    params: data
  })
}
// 收款账户
export function GetHongreAccount(data) {
  return request({
    url: 'HongrenAds/GetHongreAccount',
    method: 'get',
    params: data
  })
}

// 关联推广单据列表
export function GetPageList(data) {
  return request({
    url: 'celeb/Query/GetPageList',
    method: 'post',
    data: data
  })
}
// 获取红人默认收款账户信息
export function GetLastCelebCompanyFundInfo(data) {
  return request({
    url: 'celeb/CelebPromoteAuthorizeApply/GetLastCelebCompanyFundInfo',
    method: 'get',
    params: data
  })
}
// 获取收款账户下拉列表
export function GetCompanyFundAccountList(data) {
  return request({
    url: 'celeb/CelebPromoteAuthorizeApply/GetCompanyFundAccountList',
    method: 'get',
    params: data
  })
}
// 删除视频授权申请
export function DeleteVidoApplyByIds(data) {
  return request({
    url: 'celeb/CelebPromoteAuthorizeApply/DeleteVidoApplyByIds',
    method: 'post',
    data: data
  })
}
// 获取银行信息
export function GetCompanyArchiveDetails(data) {
  return request({
    url: 'erp/CompanyArchive/GetCompanyArchiveDetails',
    method: 'get',
    params: data
  })
}

// 财务审核权限处理接口
export function HasBaseConfigRole(data) {
  return request({
    url: 'CelebPromote/HasBaseConfigRole',
    method: 'get',
    params: data
  })
}
