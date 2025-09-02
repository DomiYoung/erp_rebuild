const btnObj = {
  submit_btn: '提交审批', // 提交审批按钮
  update_btn: '修改', // 修改按钮
  add_plateform_btn: '新增平台', // 新增平台
  delete_btn: '删除', // 删除按钮
  unsubmit_btn: '撤回审批', // 撤回审批按钮
  agree_btn: '通过', // 通过按钮
  reject_btn: '驳回', // 驳回按钮
  settlement_btn: '结算确认', // 结算确认按钮
  purpose_change_btn: '变更合作', // 合作变更按钮
  cancle_btn: '取消合作', // 取消合作按钮
  publish_btn: '去发布', // 去发布按钮
  acceptance_btn: '去验收', // 去验收按钮
  settlement_detail_btn: '结算详情', // 结算明细详情按钮
  acceptanc_detail_btn: '验收详情', // 验收详情按钮
  publish_detail_btn: '发布详情', // 发布详情按钮
  re_publish_btn: '重新发布', // 重新发布按钮
  un_acceptance_btn: '反向验收', // 反向验收按钮
  cancel_publish_btn: '取消发布', // 取消发布按钮
  add_publish_btn: '补充发布', // 补充发布按钮
  virtual_publish_btn: '虚拟发布', // 虚拟发布按钮
  send_brief_btn: '发送brief' // 发送brief按钮
}

export function processingButton(obj) {
  const list = [
    {
      name: btnObj.submit_btn,
      className: 'primary-btn',
      fnName: 'submit',
      isShow: obj.is_submit_btn
    },
    {
      name: btnObj.update_btn,
      className: 'info_btn',
      fnName: 'updatePlateform',
      isShow: obj.is_update_btn
    },
    {
      name: btnObj.add_plateform_btn,
      className: 'info_btn',
      fnName: 'addPlateform',
      isShow: obj.is_add_plateform_btn
    },
    {
      name: btnObj.delete_btn,
      className: 'info_btn',
      fnName: 'deletePlateform',
      isShow: obj.is_delete_btn
    },
    {
      name: btnObj.agree_btn,
      className: 'success',
      fnName: 'agree',
      isShow: obj.is_agree_btn
    },
    {
      name: btnObj.reject_btn,
      className: 'danger',
      fnName: 'reject',
      isShow: obj.is_reject_btn
    },
    {
      name: btnObj.unsubmit_btn,
      className: 'info_btn',
      fnName: 'unsubmit',
      isShow: obj.is_unsubmit_btn
    },

    {
      name: btnObj.settlement_btn,
      className: 'primary-btn',
      fnName: 'settlementConfirm',
      isShow: obj.is_settlement_btn
    },

    {
      name: btnObj.purpose_change_btn,
      className: 'info_btn',
      fnName: 'changePurpose',
      isShow: obj.is_purpose_change_btn
    },

    {
      name: btnObj.acceptance_btn,
      className: 'primary-btn',
      fnName: 'createAcceptance',
      isShow: obj.is_acceptance_btn
    },

    {
      name: btnObj.publish_btn,
      className: 'primary-btn',
      fnName: 'createPublish',
      isShow: obj.is_publish_btn
    },

    {
      name: btnObj.cancle_btn,
      className: 'info_btn',
      fnName: 'canclePromotionWork',
      isShow: obj.is_cancle_btn
    },

    {
      name: btnObj.re_publish_btn,
      className: 'info_btn',
      fnName: 'refreshPublish',
      isShow: obj.is_re_publish_btn
    },

    {
      name: btnObj.settlement_detail_btn,
      className: 'info_btn',
      fnName: 'settlementDetail',
      isShow: obj.is_settlement_detail_btn
    },

    {
      name: btnObj.acceptanc_detail_btn,
      className: 'primary-btn',
      fnName: 'promotionAcceptanceDetail',
      isShow: obj.is_acceptanc_detail_btn
    },

    {
      name: btnObj.publish_detail_btn,
      className: 'info_btn',
      fnName: 'promotionPublishDetail',
      isShow: obj.is_publish_detail_btn
    },

    {
      name: btnObj.cancel_publish_btn,
      className: 'info_btn',
      fnName: 'canclePromotionPublish',
      isShow: obj.is_cancel_publish_btn,
      isDropdownMenu: true // 是否是下拉菜单
    },

    {
      name: btnObj.add_publish_btn,
      className: 'info_btn',
      fnName: 'addPublish',
      isShow: obj.is_add_publish_btn,
      isDropdownMenu: true // 是否是下拉菜单
    },
    {
      name: btnObj.un_acceptance_btn,
      className: 'primary-btn',
      fnName: 'unAcceptance',
      isShow: obj.is_un_acceptance_btn,
      isDropdownMenu: true // 是否是下拉菜单
    },
    {
      name: btnObj.send_brief_btn,
      className: 'primary-btn',
      fnName: 'sendBrief',
      isShow: obj.is_send_brief_btn,
      isDropdownMenu: true // 是否是下拉菜单
    },
    {
      name: btnObj.virtual_publish_btn,
      className: 'primary-btn',
      fnName: 'virtualPublish',
      isShow: obj.is_virtual_publish_btn
    }

  ]
  return list
}
