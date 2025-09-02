import request from '@/utils/request'

// 采购绩效配置一览

export function KpiConfigList(query) {
  return request({
    url: 'KpiAssess/KpiConfigList',
    method: 'get',
    params: query
  })
}
// 采购绩效配置明细
export function KpiConfigDetail(query) {
  return request({
    url: 'KpiAssess/KpiConfigDetail',
    method: 'get',
    params: query
  })
}
// 保存配置
export function SaveConfig(data) {
  return request({
    url: 'KpiAssess/SaveConfig',
    method: 'post',
    data: data
  })
}
// 获取数据
export function GetManagerKpiAssessList(query) {
  return request({
    url: 'KpiAssess/GetManagerKpiAssessList',
    method: 'get',
    params: query
  })
}
// 保存数据

export function ConfirmManagerData(data) {
  return request({
    url: 'KpiAssess/ConfirmManagerData',
    method: 'post',
    data: data
  })
}
// 获取历史
export function GetPurchaseHistoryListByCondition(query) {
  return request({
    url: 'KpiAssess/GetPurchaseHistoryListByCondition',
    method: 'get',
    params: query
  })
}

// 
export function GetManagerHistoryListByCondition(query) {
  return request({
    url: 'KpiAssess/GetManagerHistoryListByCondition',
    method: 'get',
    params: query
  })
}

// 获取采购分数
export function GetKpiAssessListByCondition(query) {
  return request({
    url: 'KpiAssess/GetKpiAssessListByCondition',
    method: 'get',
    params: query
  })
}

// 审核 
export function ConfirmData(data) {
  return request({
    url: 'KpiAssess/ConfirmData',
    method: 'post',
    data: data
  })
}

// 获取断货列表
export function GetStockOutDetailList(data) {
  return request({
    url: 'KpiAssess/GetStockOutDetailList',
    method: 'get',
    params: data
  })
}

// 获取人才列表
export function GetTalents(data) {
  return request({
    url: 'Hr/GetTalents',
    method: 'get',
    params: data
  })
}
// 保存信息
export function SaveTalent(data) {
  return request({
    url: 'Hr/SaveTalent',
    method: 'post',
    data: data
  })
}
// 人员架构
export function GetOrgChartTreeData(data) {
  return request({
    url: 'Org/GetOrgChartTreeData',
    method: 'get',
    params: data
  })
}
// 人员架构
export function GetStaffArchivesByCondition(data) {
  return request({
    url: 'Staff/GetStaffArchivesByCondition',
    method: 'get',
    params: data
  })
}

// 查看采购绩效的工资（人事）
export function GetHistoryData4SalaryAssistant(data) {
  return request({
    url: 'KpiAssess/GetHistoryData4SalaryAssistant',
    method: 'get',
    params: data
  })
}

// 保存
export function AddStaffArchives(data) {
  return request({
    url: 'Staff/AddStaffArchives',
    method: 'post',
    data: data
  })
}
//编辑
export function EditStaffArchives(data) {
  return request({
    url: 'Staff/EditStaffArchives',
    method: 'post',
    data: data
  })
}
// 删除人员
export function DeleteStaffArchivesById(data) {
  return request({
    url: 'Staff/DeleteStaffArchivesById',
    method: 'post',
    data: data
  })
}

// 查询考勤信息
export function GetStaffAttendanceByCondition(data) {
  return request({
    url: 'Staff/GetStaffAttendanceByCondition',
    method: 'get',
    params: data
  })
}
// 导入
export function ImportStaffFilesInfo(data) {
  return request({
    url: 'Staff/ImportStaffFilesInfo',
    method: 'post',
    data: data
  })
}

// 导入
export function ImportStaffAttendanceInfo(data) {
  return request({
    url: 'Staff/ImportStaffAttendanceInfo',
    method: 'post',
    data: data
  })
}

// 删除员工考勤数据
export function DeleteStaffAttendanceById(data) {
  return request({
    url: 'Staff/DeleteStaffAttendanceById',
    method: 'post',
    data: data
  })
}

// 新增
export function AddStaffAttendance(data) {
  return request({
    url: 'Staff/AddStaffAttendance',
    method: 'post',
    data: data
  })
}

// 编辑
export function EditStaffAttendance(data) {
  return request({
    url: 'Staff/EditStaffAttendance',
    method: 'post',
    data: data
  })
}

// 员工薪资查询
export function GetStaffWagesByCondition(data) {
  return request({
    url: 'Staff/GetStaffWagesByCondition',
    method: 'get',
    params: data
  })
}
// 员工薪资编辑保存EditStaffWages
export function EditStaffWages(data) {
  return request({
    url: 'Staff/EditStaffWages',
    method: 'post',
    data: data
  })
}
// 员工薪资得导出按钮
export function ExportStaffWages(data) {
  return request({
    url: 'Staff/ExportStaffWages',
    method: 'get',
    params: data
  })
}
// 五险一金查询接口
export function GetStaffSocial(data) {
  return request({
    url: 'Staff/GetStaffSocial',
    method: 'get',
    params: data
  })
}
// 五险一金的编辑保存
export function EditStaffSocial(data) {
  return request({
    url: 'Staff/EditStaffSocial',
    method: 'post',
    data: data
  })
}

// 获取日历
export function GetHolidayInfo(data) {
  return request({
    url: 'Staff/GetHolidayInfo',
    method: 'get',
    params: data
  })
}

// 编辑日期
export function EditHolidayInfo(data) {
  return request({
    url: 'Staff/EditHolidayInfo',
    method: 'post',
    data: data
  })
}

// 员工薪资批量导入
export function ImportStaffAccumulatedData(data) {
  return request({
    url: 'Staff/ImportStaffAccumulatedData',
    method: 'post',
    data: data
  })
}

// 请求验证码接口
export function RequestVerifyCode(data) {
  return request({
    url: 'Staff/RequestVerifyCode',
    method: 'get',
    params: data
  })
}

// 重置密码接口
export function ResetSalarySecretKey(data) {
  return request({
    url: 'Staff/ResetSalarySecretKey',
    method: 'post',
    data: data
  })
}

// 密码校验接口
export function CheckInputSecret(data) {
  return request({
    url: 'Staff/CheckInputSecret',
    method: 'get',
    params: data
  })
}

// 查询员工考勤汇总
export function GetStaffAttendanceSummaryByCondition(data) {
  return request({
    url: 'Staff/GetStaffAttendanceSummaryByCondition',
    method: 'get',
    params: data
  })
}
// 查询新增考勤时员工状态
export function QueryStaffStatusByNo(data) {
  return request({
    url: 'Staff/QueryStaffStatusByNo',
    method: 'post',
    data: data
  })
}

// 查询资产列表
export function GetCompanyAssetFullList(data) {
  return request({
    url: 'CompanyAsset/GetCompanyAssetFullList',
    method: 'get',
    params: data
  })
}
// 新增资产列表
export function AddCompanyAssetInfo(data) {
  return request({
    url: 'CompanyAsset/AddCompanyAssetInfo',
    method: 'post',
    data: data
  })
}
// 更新资产列表
export function UpdateCompanyAssetInfo(data) {
  return request({
    url: 'CompanyAsset/UpdateCompanyAssetInfo',
    method: 'post',
    data: data
  })
}

// 删除资产列表
export function DeleteCompanyAssetInfo(data) {
  return request({
    url: 'CompanyAsset/DeleteCompanyAssetInfo',
    method: 'post',
    data: data
  })
}
//导出资产
export function ExportCompanyAssetInfoList(data) {
  return request({
    url: 'CompanyAsset/ExportCompanyAssetInfoList',
    method: 'post',
    data: data
  })
}

// 五险一金配置页面新增保存
export function PaymentRatioAdd(data) {
  return request({
    url: 'Staff/PaymentRatioAdd',
    method: 'post',
    data: data
  })
}
// 五险一金配置查询
export function PaymentRatioQueryList(data) {
  return request({
    url: 'Staff/PaymentRatioQueryList',
    method: 'get',
    params: data
  })
}
// 五险一金配置修改
export function PaymentRatioUpdateById(data) {
  return request({
    url: 'Staff/PaymentRatioUpdateById',
    method: 'post',
    data: data
  })
}
// 五险一金配置启用
export function SetupEnabledById(data) {
  return request({
    url: 'Staff/SetupEnabledById',
    method: 'get',
    params: data
  })
}

// 部门人员列表
export function GetDepartmentOwerFullList(data) {
  return request({
    url: 'CompanyAsset/GetDepartmentOwerFullList',
    method: 'get',
    params: data
  })
}

// 考勤配置页面新增
export function AddDeductParmInfo(data) {
  return request({
    url: 'Staff/AddDeductParmInfo',
    method: 'post',
    data: data
  })
}
// 考勤配置页面列表
export function GetDeductParmInfo(data) {
  return request({
    url: 'Staff/GetDeductParmInfo',
    method: 'get',
    params: data
  })
}
// 考勤配置页面编辑
export function EditDeductParmInfo(data) {
  return request({
    url: 'Staff/EditDeductParmInfo',
    method: 'post',
    data: data
  })
}
// 考勤配置页面启用
export function SetupEnabled(data) {
  return request({
    url: 'Staff/SetupEnabled',
    method: 'post',
    data: data
  })
}
// 添加/修改部门人员
export function SaveDepowershipCompanyAssetInfo(data) {
  return request({
    url: 'CompanyAsset/SaveDepowershipCompanyAssetInfo',
    method: 'post',
    data: data
  })
}
//!获取部门的接口
export function GetOrgChartTreeDataFromRegister(data) {
  return request({
    url: 'Org/GetOrgChartTreeDataFromRegister',
    method: 'get',
    params: data
  })
}

// 查询部门
export function GetDepartmentList(data) {
  return request({
    url: 'CompanyAsset/GetDepartmentList',
    method: 'get',
    params: data
  })
}
//!人员架构新增节点
export function AddNewNode(data) {
  return request({
    url: 'Org/AddNewNode',
    method: 'post',
    data: data
  })
}

// 导入部门人员
export function ImportDepowershipCompanyAsset(data) {
  return request({
    url: 'CompanyAsset/ImportDepowershipCompanyAsset',
    method: 'post',
    data: data
  })
}

//!人员架构删除节点
export function DeleteNode(data) {
  return request({
    url: 'Org/DeleteNode',
    method: 'post',
    data: data
  })
}
//!获取公司的接口
export function GetCompanyList(data) {
  return request({
    url: 'Staff/GetCompanyList',
    method: 'get',
    params: data
  })
}
//获取日志接口
export function GetHistory(data) {
  return request({
    url: 'Staff/GetHistory',
    method: 'get',
    params: data
  })
}
// 根据所选择的部门获取持有人 user_department_name
export function GetOwnerByDepartment(data) {
  return request({
    url: 'CompanyAsset/GetOwnerByDepartment',
    method: 'get',
    params: data
  })
}

// 密码校验获取验证码的接口
export function PushVerifyCode(data) {
  return request({
    url: 'Staff/PushVerifyCode',
    method: 'post',
    data: data
  })
}
// 删除部门人员
export function DeleteDepowershipCompanyAssetInfo(data) {
  return request({
    url: 'CompanyAsset/DeleteDepowershipCompanyAssetInfo',
    method: 'post',
    data: data
  })
}

// 资产归档/作废
export function UpdateStatuByID(data) {
  return request({
    url: 'CompanyAsset/UpdateStatuByID',
    method: 'post',
    data: data
  })
}
// 密码校验校验验证码的接口
export function GetRequestToken(data) {
  return request({
    url: 'Staff/GetRequestToken',
    method: 'post',
    data: data
  })
}
// 校验token时效性的空方法
export function Brank(data) {
  return request({
    url: 'Staff/Brank',
    method: 'post',
    data: data
  })
}
// 访问记录
export function GetInterfaceList(data) {
  return request({
    url: 'Staff/GetInterfaceList',
    method: 'get',
    params: data
  })
}
// 获取组织架构
export function GetRegisterOrgTree(data) {
  return request({
    url: 'Org/GetRegisterOrgTree',
    method: 'get',
    params: data
  })
}
// 编辑确定的接口
export function EditNodeName(data) {
    return request({
      url: 'Org/EditNodeName',
      method: 'post',
      data: data
    })
}
// 上传
export function ImportStaffTotalIncome(data) {
    return request({
      url: 'Staff/ImportStaffTotalIncome',
      method: 'post',
      data: data
    })
}
export function GetPurchaseKpiAssess(data) {
  return request({
    url: 'KpiAssess/GetPurchaseKpiAssess',
    method: 'get',
    params: data
  })
}
export function ExportPurchaseKpiAssess(data) {
  return request({
    url: 'KpiAssess/ExportPurchaseKpiAssess',
    method: 'get',
    params: data
  })
}
// 小组数据审核
export function ConfirmKpiData(data) {
    return request({
      url: 'KpiAssess/ConfirmKpiData',
      method: 'post',
      data: data
    })
}
// 历史绩效导出
export function ExportHisAssessList(data) {
    return request({
      url: 'KpiAssess/ExportHisAssessList',
      method: 'get',
      params: data
    })
}
// 历史绩效详情导出
export function ExportHisAssessDetailList(data) {
    return request({
      url: 'KpiAssess/ExportHisAssessDetailList',
      method: 'get',
      params: data
    })
}
// 考核店铺list
export function AssessWarehouseList(data) {
    return request({
      url: 'KpiAssess/AssessWarehouseList',
      method: 'get',
      params: data
    })
}
// 通过员工工号请求姓名
export function GetSatffInfoByStaffNO(data) {
    return request({
      url: 'Staff/GetSatffInfoByStaffNO',
      method: 'get',
      params: data
    })
}
// 离职人员保存接口
export function AddWages4ResignedStaff(data) {
    return request({
      url: 'Staff/AddWages4ResignedStaff',
      method: 'post',
      data: data
    })
}
// 五险一金导出
export function ExportStaffSocial(data) {
    return request({
      url: 'Staff/ExportStaffSocial',
      method: 'get',
      params: data
    })
}
// 专项扣除费用保存接口
export function ImportStaffSpecialDeductionExpense(data) {
    return request({
      url: 'Staff/ImportStaffSpecialDeductionExpense',
      method: 'post',
      data: data
    })
}
