<template>
  <div v-loading="boadyLoading" class="fx-orderlist-wrapper" style="padding-bottom: 50px">
    <div class="main_body">
      <div class="main_body_content">
        <div class="title">查看分销平台客户详情--{{ title }}</div>
        <el-divider content-position="left">基础信息</el-divider>
        <!-- 表单部分 -->
        <el-form ref="form" :model="form" :rules="rules" class="form" label-position="right">
          <div class="form_flex">
            <div>
              <el-form-item id="chooseMain" label="客户主体" prop="company_name" label-width="80px">
                <ChooseMain :nc-id.sync="form.company_name" :is-check-link="false" :nc-name.sync="form.merchant_name" :name-type.sync="form.name_type" :enterprises-type.sync="form.enterprises_type" :nc-form.sync="ncform" :is-can-edit="canEditChooseMain" style="width:450px;" />
              </el-form-item>
            </div>
            <div>
              <el-form-item label="客户网名" prop="seller_nickname" label-width="80px">
                <div v-if="seller_nickname_disabled" class="el_form_flex">
                  <el-input v-trim v-model="form.seller_nickname" :disabled="seller_nickname_disabled" style="width: 80%" />
                  <el-button :disabled="!canEditChooseMain" type="danger" style="font-sieze: 12px" @click="change_nickname('seller_nickname')">变更</el-button>
                </div>
                <el-input v-trim v-else v-model="form.seller_nickname" style="width: 90%" />
              </el-form-item>
            </div>
            <div>
              <el-form-item label="店铺名称" prop="seller_shop" label-width="80px">
                <div v-if="seller_shop_disabled" class="el_form_flex">
                  <el-input v-trim v-model="form.seller_shop" :disabled="seller_shop_disabled" style="width: 90%" />
                  <el-button type="danger" style="font-sieze: 12px" @click="change_nickname('seller_shop')">变更</el-button>
                </div>
                <el-input v-trim v-else v-model="form.seller_shop" style="width: 90%" />
              </el-form-item>
            </div>
          </div>
          <div class="form_flex">
            <div>
              <el-form-item label="平台" prop="platform_id" label-width="80px">
                <el-select v-trim v-model="form.platform_id" clearable filterable placeholder="请选择" style="width: 90%">
                  <el-option v-for="item in platformArr" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>
            <div>
              <el-form-item label="渠道" prop="fx_customers_chanel_id" label-width="80px">
                <el-select v-trim v-model="form.fx_customers_chanel_id" clearable filterable placeholder="请选择" style="width: 90%">
                  <el-option v-for="item in chanelArrList" :key="item.value" :label="item.name" :value="parseInt(item.value)" />
                </el-select>
              </el-form-item>
            </div>
            <div>
              <el-form-item label="店铺等级" prop="shop_level" label-width="80px">
                <el-select v-trim v-model="form.shop_level" clearable filterable placeholder="请选择" style="width: 90%">
                  <el-option v-for="item in shop_levelArr" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>
          </div>
          <div class="form_flex">
            <div>
              <el-form-item :rules="wang_idRequired == true ? rules.wwid : [{ required: false }]" label="旺旺Id" prop="wwid" label-width="80px">
                <el-input v-trim v-model="form.wwid" style="width: 90%" />
              </el-form-item>
            </div>
            <div>
              <el-form-item :rules="shopLinkRequired == true ? rules.seller_shop_shop_link : [{ required: false }]" label="店铺链接" prop="seller_shop_shop_link" label-width="80px">
                <el-input v-trim v-model="form.seller_shop_shop_link" style="width: 90%" />
              </el-form-item>
            </div>
            <div>
              <el-form-item :rules="remarkRequired == true ? rules.remark : [{ required: false }]" label="备注" prop="remark" label-width="80px">
                <el-input v-trim v-model="form.remark" type="textarea" style="width: 90%" />
              </el-form-item>
            </div>
          </div>
          <div class="form_flex">
            <div>
              <el-form-item label="业务渠道" prop="chanel" label-width="80px">
                <el-select v-trim v-model="form.chanel" clearable filterable placeholder="请选择" style="width: 90%">
                  <el-option v-for="item in chanelList" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>
            <div></div>
            <div></div>
          </div>

          <div style="width: 98%">
            <el-divider content-position="left">
              关联合同号
              <el-tooltip placement="right-end">
                <div slot="content">
                  仅能选择分销、品牌部的已归档生效的合同，<br/>即合同类别为“品牌管理部、分销组、分销线下”，<br/>合同状态为“已签署、合同终止”。详情可查看合同一览。
                </div>
                <i class="el-icon-info" style="font-size:20px;"></i>
              </el-tooltip>
            </el-divider>
            <el-button
              v-waves
              :disabled="!form.erpa_company_archive_id"
              :type="!form.erpa_company_archive_id?'info':'primary'"
              class="primary-btn"
              round
              style="margin-bottom: 10px;"
              @click="linkPaperContract">
              关联合同
            </el-button>
            <ChooseContactList :account_no="formdata.account_no" :is-can-edit="changeMainContract" :height="300" :list.sync="formdata.contract_list" />
          </div>
          <el-divider content-position="left">开票信息</el-divider>
          <div class="check">
            <el-form-item prop="is_invoice_info">
              <el-checkbox v-trim v-model="form.is_invoice_info">填写信息</el-checkbox>
            </el-form-item>
          </div>
          <!-- 个人信息 -->
          <div v-if="person">
            <div v-if="form.is_invoice_info" class="form_flex">
              <div>
                <el-form-item label="开户银行" prop="bank_name" label-width="80px">
                  <el-input v-trim v-model="form.bank_name" style="width: 300px" />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="开户账号" prop="bank_no" label-width="80px">
                  <el-input v-trim v-model="form.bank_no" style="width: 300px" />
                </el-form-item>
              </div>
              <div></div>
            </div>
          </div>

          <!-- 企业信息 -->
          <div v-else>
            <div v-if="form.is_invoice_info" class="form_flex">
              <div>
                <el-form-item label="开户银行" prop="bank_name" label-width="80px">
                  <el-input v-trim v-model="form.bank_name" style="width: 300px" />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="开户账号" prop="bank_no" label-width="80px">
                  <el-input v-trim v-model="form.bank_no" style="width: 300px" />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="企业电话" prop="enterprise_phone" label-width="80px">
                  <el-input v-trim v-model="form.enterprise_phone" style="width: 300px" />
                </el-form-item>
              </div>
            </div>
            <div v-if="form.is_invoice_info" class="form_flex">
              <div>
                <el-form-item label="企业地址" prop="enterprise_address" label-width="80px">
                  <el-input v-trim v-model="form.enterprise_address" style="width: 300px" />
                </el-form-item>
              </div>
              <div></div>
              <div></div>
            </div>
          </div>
          <el-divider content-position="left">主体信息</el-divider>
          <div v-if="person">
            <div class="form_flex">
              <div>
                <el-form-item label="身份证号" label-width="95px">
                  <el-input v-trim v-model="form.legal_person_id_card" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="是否境外" label-width="100px">
                  <el-input v-trim v-model="form.enterprises_type" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="主体属性" label-width="200px">
                  <el-input v-trim v-model="form.name_type" style="width: 300px" disabled />
                </el-form-item>
              </div>
            </div>
          </div>
          <div v-else>
            <div class="form_flex">
              <div>
                <el-form-item label="公司名称" prop="company_name" label-width="95px">
                  <el-input v-trim v-model="form.company_name" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="法人姓名" prop="legal_person_name" label-width="100px">
                  <el-input v-trim v-model="form.legal_person_name" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="法人身份证号" label-width="200px">
                  <el-input v-trim v-model="form.legal_person_id_card" style="width: 300px" disabled />
                </el-form-item>
              </div>
            </div>
            <div class="form_flex">
              <div>
                <el-form-item label="是否境外" label-width="100px">
                  <el-input v-trim v-model="form.enterprises_type" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="注册号/统一社会信用代码" prop="registration_no" label-width="100px">
                  <el-input v-trim v-model="form.registration_no" style="width: 300px" disabled />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="注册地" prop="registration" label-width="200px">
                  <el-input v-trim v-model="form.registration" style="width: 300px" disabled />
                </el-form-item>
              </div>
            </div>
            <div class="form_flex">
              <div>
                <el-form-item label="营业期限起" label-width="95px">
                  <el-date-picker v-trim v-model="form.period_start" disabled clearable type="date" style="width:300px" placeholder="营业期限起" format="yyyy - MM - dd " value-format="yyyy-MM-dd" />
                </el-form-item>
              </div>
              <div>
                <el-form-item label="营业期限止" label-width="100px">
                  <el-date-picker v-trim v-model="form.period_end" disabled clearable type="date" style="width:300px" placeholder="营业期限止" format="yyyy - MM - dd " value-format="yyyy-MM-dd" />
                </el-form-item>

              </div>
              <div>
                <el-form-item label="是否一般纳税人" prop="is_general_tax" label-width="200px">
                  <el-input v-trim v-model="form.is_general_tax" style="width: 300px" disabled />
                </el-form-item>
              </div>
            </div>
            <el-form-item label="主体属性" label-width="95px">
              <el-input v-trim v-model="form.name_type" style="width: 300px" disabled />
            </el-form-item>
            <el-form-item v-if="form.business_license" label="营业执照" label-width="95px">
              <div class="lince_img">
                <UploadFile id="business_license" :files="form.business_license" :max-files="9999" :disabled="true" :is-allow="false" />
              </div>
            </el-form-item>
            <el-form-item v-if="form.is_general_tax == '是'||form.is_general_tax == 1" label="纳税人资质" label-width="95px">
              <div class="lince_img">
                <UploadFile id="qualification" :files="form.qualification" :max-files="9999" :disabled="true" :is-allow="false" />
              </div>
            </el-form-item>
          </div>

          <el-divider content-position="left">其它补充信息</el-divider>
          <el-form-item label="附件" label-width="80px">
            <UploadFile id="business_license" :files="business_license" :accepted-files="'.jpg,.gif,.png,.pdf,.doc,.docx'" :max-files="9999" :disabled="true" @changeFile="uopladFile" />
          </el-form-item>
        </el-form>
        <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
          <el-tab-pane label="联系人信息" name="first">
            <ContactInfo ref="contact_info" />
          </el-tab-pane>
          <el-tab-pane label="收货地址" name="second">
            <ReceivAddress ref="receive_address" />
          </el-tab-pane>
        </el-tabs>
        <div v-if="row.audit_status === 0 && approval_remarks">
          <el-divider content-position="left">其他补充信息</el-divider>
          <div style="display: flex">
            <div>驳回原因:</div>
            <el-input v-trim v-model="approval_remarks" type="textarea" disabled style="width: 90%" />
          </div>
        </div>
      </div>
      <el-dialog :title="changeTitle" :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" width="35%">
        <el-form ref="Form" :model="Form" :rules="rules">
          <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-form-item v-if="show_seller_nickname" label="客户网名" label-width="35%" prop="seller_nickname">
                <el-input v-trim v-model="Form.seller_nickname" autocomplete="off" style="width: 200px" />
              </el-form-item>

              <el-form-item v-else label="店铺名称" label-width="35%" prop="seller_shop">
                <el-input v-trim v-model="Form.seller_shop" autocomplete="off" style="width: 200px" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取 消</el-button>
          <el-button v-if="show_seller_nickname" type="primary" @click="submit('seller_nickname')">确 定</el-button>
          <el-button v-else type="primary" @click="submit('seller_shop')">确 定</el-button>
        </div>
      </el-dialog>
      <el-dialog
        v-if="linkVisible"
        :visible.sync="linkVisible"
        :append-to-body="true"
        :close-on-click-modal="false"
        custom-class="linkContractClass"
        title="关联合同"
        width="50%">
        <el-form ref="linkForm" :model="linkFormData" :rules="rules" label-position="left">
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="合同编号" label-width="100px" prop="contract_no">
                <el-input
                  v-trim
                  v-model="linkFormData.contract_no"
                  autocomplete="off"
                  style="width: 100%"
                  @change="getContractInfo"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item :rules="{ required: true, message: '请选择', trigger: ['blur', 'change'] }" label="主合同编号" label-width="100px" prop="id">
                <el-select
                  v-trim
                  v-model="linkFormData.id"
                  style="width: 100%"
                  filterable
                  placeholder="请选择"
                  @change="(val) => changeMainContractCode(val, item)"
                >
                  <el-option v-for="item in linkFormData.master_contract_no_list" :key="item.code" :label="item.name" :value="item.code" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10" style="margin-top:10px">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-form-item label="" prop="pay_account_list">
                <div v-for="( item, index ) in linkFormData.pay_account_list" :key="index" class="rebateRules-container">
                  <span class="margin-right-20">打款人</span>
                  <el-form-item
                    :prop="'pay_account_list.'+index+'.account_name'"
                    :rules="[{ required: isDaifaPaper, message: '请输入', trigger: ['blur'] },
                  ]">
                    <el-input v-model="item.account_name" :disabled="linkFormData.file_type<2" placeholder="请输入" />
                  </el-form-item>
                  <span class="margin-right-20">银行账号</span>
                  <el-form-item ref="account_no" :prop="'pay_account_list.'+index+'.account_no'" :rules="{ required: isDaifaPaper, message: '请输入', trigger: ['blur'] }">
                    <el-input v-model="item.account_no" :disabled="linkFormData.file_type<2" placeholder="请输入"/>
                  </el-form-item>
                  <span class="margin-right-20">关系</span>
                  <el-form-item ref="is_relation" :prop="'pay_account_list.'+index+'.is_relation'" :rules="{ required: isDaifaPaper, message: '请选择', trigger: ['blur', 'change'] }">
                    <el-select
                      v-trim
                      v-model="item.is_relation"
                      :disabled="linkFormData.file_type<2"
                      value-key="value"
                      clearable
                      filterable
                      placeholder="请选择"
                      @change="(val) => changeRelation(val, item)"
                    >
                      <el-option v-for="el in payAccountRelationList" :key="el.value" :label="el.name" :value="el.value" />
                    </el-select>
                  </el-form-item>
                  <span class="rebateRules-container-opt-button">
                    <el-button v-if="+index!==0&&linkFormData.file_type>1" type="danger" icon="el-icon-delete" @click="removeOneRules(index)"/>
                    <el-button v-if="+index===0&&linkFormData.file_type>1" type="primary" icon="el-icon-plus" @click="addOneMoreRules"/>
                  </span>
                </div>
              </el-form-item>
            </el-col>
            <el-divider content-position="left">合同信息</el-divider>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <el-table
                :data="linkFormData.esign_flow_list"
                stripe
                border
                class="tableStyle2"
                header-cell-class-name="headerstyle2"
                style="width: 100%">
                <el-table-column
                  prop="esign_name"
                  label="合同名称"
                />
                <el-table-column
                  prop="contract_tag_name"
                  label="标签"
                  width="120"/>
                <el-table-column
                  prop="status_name"
                  label="合同状态"
                  width="120"
                />
                <el-table-column
                  prop="expire_time"
                  label="合同有效期"
                  width="180"
                >
                  <template slot-scope="scope">
                    {{ parseTime(scope.row.expire_time, "{y}-{m}-{d} {h}:{i}:{s}") }}
                  </template>
                </el-table-column>
                <el-table-column
                  prop="create_user_name"
                  width="120"
                  label="创建人"/>
              </el-table>
            </el-col>
          </el-row>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button @click="linkVisible = false">取 消</el-button>
          <el-button type="primary" @click="submitLinkContract">确 定</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  GetOptionGroup // 获取下拉菜单的数据
} from '@/api/distribution'
import {
  GetRelationContract, // 弹出框获取合同信息
  CheckPayAccount, // 合同绑定校验
  GetCompanyRelation // 打款关系
} from '@/api/distributions/addSellerListNew.js'
import {
  AddSeller,
  GetSellerById // 分销平台客户一览---详情分销客户
} from '@/api/sellerListNew'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import UploadFile from '@/components/UploadFile'
import ChooseContactList from './ChooseContactList'
import ContactInfo from './ContactInfo'
import ReceivAddress from './ReceivAddress'
import { parseTime } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'AddSeller',
  components: {
    // 组件的引用
    ChooseMain,
    ChooseContactList,
    UploadFile,
    ContactInfo,
    ReceivAddress
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      // 基础信息
      // BASE_CDN_API: process.env.BASE_CDN_API,
      title: '新增',
      Form: {
        seller_nickname: '',
        seller_shop: ''
      },
      form: {
        company_name: '',
        merchant_name: '',
        // 是否境外
        enterprises_type: '',
        seller_nickname: '',
        seller_shop: '',
        platform_id: '',
        shop_level: '',
        // 渠道
        fx_customers_chanel_id: '',
        // 旺旺id
        wwid: '',
        // 店铺链接
        seller_shop_shop_link: '',
        // 备注
        remark: '',
        is_invoice_info: true,
        // 开户银行
        bank_name: '',
        // 开户账号
        bank_no: '',
        // 身份证号  法人身份证号
        legal_person_id_card: '',

        // 主体属性
        name_type: '',
        // 企业电话
        enterprise_phone: '',
        // 企业地址
        enterprise_address: '',
        // 法人姓名
        legal_person_name: '',

        // 统一社会注册信用代码
        registration_no: '',
        // 营业时间起
        period_start: '',
        // 营业时间止
        period_end: '',
        // 注册地
        registration: '',
        // 营业执照图片
        business_license: '',
        qualification: '',
        // 是否一般纳税人
        is_general_tax: '',
        // 业务渠道
        chanel: '',
        // 主体id
        erpa_company_archive_id: '',
        // 版本号
        record_id: ''
      },
      ncform: {},
      isChangeData: false,
      // 关联合同号内部的信息
      formdata: {
        account_no: 'NA',
        // 全部合同
        contract_list: [{ id: '', is_overdue: 0 }],
        // 有效期合同
        Effective_list: [{ id: '' }]
      },

      // 显示过期合同
      showExpiredContracts: false,
      platformArr: [
        // { value: -1, label: '全部' },
        { value: 1, label: '线上' },
        { value: 2, label: '线下' },
        { value: 3, label: '国际' },
        { value: 4, label: '其它' }
      ],
      // 业务渠道
      chanelList: [
        { value: '01', label: '分销' },
        { value: '02', label: '平台' }
      ],
      shop_levelArr: [],
      // 渠道
      chanelArr: [],
      chanelArrList: [],

      // 备注的动态必填项
      remarkRequired: false,
      shopLinkRequired: false,
      wang_idRequired: false,
      // formdata: {},
      changeMainContract: true, // 变更主体合同
      business_license: '', // 营业执照
      // 默认展示个人信息
      person: true,
      // tab栏标签
      activeName: 'first',
      contractInfoList: [],
      business_license_arr: [],
      business_licenseArr: [],
      row: {},
      seller_nickname_disabled: false,
      canEditChooseMain: true,
      seller_shop_disabled: false,
      visible: false,
      show_seller_nickname: true,
      changeTitle: '变更客户网名',
      // 开票信息id
      invoiceInfoList_id: null,
      // loading: false,
      saveLoading: false,
      // 驳回原因
      approval_remarks: '',
      boadyLoading: false,
      rules: {
        company_name: [{ required: true, message: '请选择客户主体', trigger: 'change' }],
        seller_nickname: [{ required: true, message: '请填写客户网名', trigger: 'blur' }],
        seller_shop: [{ required: true, message: '请填写店铺名称', trigger: 'blur' }],
        platform_id: [{ required: true, message: '请选择平台', trigger: 'change' }],
        fx_customers_chanel_id: [{ required: true, message: '请选择渠道', trigger: 'blur' }],
        bank_name: [{ required: true, message: '请填写开户银行', trigger: 'blur' }],
        bank_no: [{ required: true, message: '请填写开户账号', trigger: 'blur' }],
        legal_person_id_card: [{ required: true, message: '请填写身份证号', trigger: 'blur' }],
        enterprises_type: [{ required: true, message: '是否境外不能为空', trigger: 'blur' }],
        name_type: [{ required: true, message: '属性不能为空', trigger: 'blur' }],
        enterprise_phone: [
          { required: true, message: '企业电话不能为空', trigger: 'blur' },
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        enterprise_address: [{ required: true, message: '企业地址不能为空', trigger: 'blur' }],
        seller_shop_shop_link: [{ required: true, message: '店铺链接不能为空', trigger: 'blur' }],
        remark: [{ required: true, message: '备注不能为空', trigger: 'blur' }],
        wwid: [{ required: true, message: '旺旺id不能为空', trigger: 'blur' }]
      },
      mainContractList: [], // 主合同编号
      linkVisible: false, // 关联纸质合同弹框
      linkFormData: {
        erpa_company_archive_id: 0, // 主体ID
        fx_seller_id: '', // 分销商Id
        pay_account_list: [
          // {
          //   account_name: '', // 打款人,
          //   account_no: '', // 银行账号
          //   is_relation: '' // 关系
          // }
        ]
        // file_type: 1 // 1 线上 2线下
      }, // 关联纸质合同内部信息
      payAccountRelationList: [] // 打款关系数据源
    }
  },
  computed: {
    // 计算属性
    isDaifaPaper(ctx) {
      const { contract_tag, file_type } = ctx.linkFormData['esign_flow_list'][0]
      return !(contract_tag === 'daifa' && file_type === 2)
    }
  },
  watch: {
    // 监测变化平台变化
    'form.platform_id': {
      handler: function(newVal, oldVal) {
        if (newVal === 1) {
          this.getInfo()
          this.form.fx_customers_chanel_id = ''
          this.remarkRequired = false
        } else {
          this.remarkRequired = true
          // 只有平台类型选择线上的时候，下拉框才会从后台拿到数据，否则都是其他
          this.chanelArrList = [{ value: 6, name: '其它' }]
          setTimeout(() => {
            this.form.fx_customers_chanel_id = 6
          }, 500)
        }
      },
      deep: true
    },
    // 监测渠道变化
    'form.fx_customers_chanel_id': {
      handler: function(newVal, oldVal) {
        if (newVal === 2) {
          // 选择淘宝
          this.wang_idRequired = true
          this.shopLinkRequired = true
        } else if (newVal === 6) {
          // 选择其他
          this.wang_idRequired = false
          this.shopLinkRequired = false
        } else if (newVal === 7 || newVal === 8 || newVal === 9 || newVal === 10) {
          // “抖音、快手、蘑菇街、考拉  店铺链接为必填，旺旺id和备注非必填
          this.shopLinkRequired = true
          this.wang_idRequired = false
        } else if (newVal === 11 || newVal === 12 || newVal === 13 || newVal === 14) {
          // “微商、app、公众号、小程序  店铺链接旺旺id和备注非必填
          this.shopLinkRequired = false
          this.wang_idRequired = false
        } else {
          this.wang_idRequired = false
          this.shopLinkRequired = true
        }
      },
      deep: true
    },

    // 监听客户主体信息
    ncform: {
      handler: function(newVal, oldVal) {
        // 是否境外
        /**
         *  当用户直接从列表点击详情进来的时候，我们希望他是默认加载回填的，不用去监听 ncform 表单
         *  一旦监听了，ncform 就是一个空表单，就会导致有的数据回填不上去
         */
        if (Object.keys(newVal).length !== 0) {
          setTimeout(() => {
            if (newVal.enterprises_type === '0') {
              this.form.enterprises_type = '境内'
            } else if (newVal.enterprises_type === '1') {
              this.form.enterprises_type = '境外'
            }
          }, 50)

          // 身份证号
          this.form.legal_person_id_card = newVal.legal_person_id_card
          // 公司简称
          this.form.company_name = newVal.name
          // 法人姓名
          this.form.legal_person_name = newVal.legal_person_name
          // 主体id
          this.form.erpa_company_archive_id = newVal.id
          // 法人身份证号
          // this.form.legal_person_id_card = newVal.legal_person_id_card
          // 统一社会信用注册代码
          this.form.registration_no = newVal.registration_no
          // 营业时间起
          this.form.period_start = parseTime(newVal.period_start)
          // 营业时间止
          this.form.period_end = parseTime(newVal.period_end)
          // 注册地
          this.form.registration = newVal.registration
          // 营业执照图片
          this.form.business_license = newVal.business_license
          // 一般纳税人资质证明
          this.form.qualification = newVal.qualification

          // 是否一般纳税人
          this.form.is_general_tax = newVal.is_general_tax
          if (this.form.is_general_tax === 1) {
            this.form.is_general_tax = '是'
          } else {
            this.form.is_general_tax = '否'
          }
          // 主体属性
          if (newVal.name_type === 0) {
            this.form.name_type = '公司'
            this.person = false
          } else if (newVal.name_type === 1) {
            this.form.name_type = '个人'
            this.person = true
          }
        }
      },
      deep: true
    }
  },
  created() {
    // 实例被创建之后时干些事情
    this.handleGetInfo()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    if (this.$route.query.id) {
      this.getDetail(this.$route.query.id, 0)
    }
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    parseTime,
    getDetail(id, offset = 0) {
      this.boadyLoading = true
      GetSellerById({
        fx_seller_id: this.$route.query.id,
        offset
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.boadyLoading = false
          this.row = res.data.res_content.info
          // 判断是个人还是企业
          if (this.row.name_type === 0) {
            // 企业
            this.person = false
          } else if (this.row.name_type === 1) {
            // 个人
            this.person = true
          }
          if (this.row.audit_status === 0) {
            this.title = '草稿'
          }

          if (this.row.audit_status === 1) {
            // 在已审核的编辑页面，变更客户网名和店铺名称是需要弹框展示的
            this.seller_nickname_disabled = true
            this.seller_shop_disabled = true
            // 在已审核的编辑页面，点击更改信息进来,如果是已经合作的，不可编辑客户主体和客户网名
            if (this.row.cooperation_status === 1) {
              this.canEditChooseMain = false
            } else {
              this.canEditChooseMain = true
            }
          }

          // 向父组件传回状态
          const statusObject = {
            audit_status: this.row.audit_status,
            is_black: this.row.is_black,
            is_audit: this.row.is_audit,
            btnPrev: res.data.res_content.enable_backforward,
            btnNext: res.data.res_content.enable_forward,
            detailId: this.row.fx_seller_id,
            cooperation_status: this.row.cooperation_status,
            // 版本号
            record_id: this.row.record_id
          }
          this.$emit('update:detailStatus', statusObject)

          /**
           *  基础信息
           */
          this.form.company_name = this.row.company_name // 客户主体
          this.form.record_id = this.row.record_id // 版本号
          this.form.erpa_company_archive_id = this.row.erpa_company_archive_id // 客户id
          this.form.seller_nickname = this.row.seller_nickname // 客户网名
          this.form.seller_shop = this.row.seller_shop // 店铺名称

          // 平台
          this.form.platform_id = this.row.platform_id
          // 业务渠道
          this.form.chanel = this.row.chanel
          // 渠道
          setTimeout(() => {
            // 每次监听平台变化都会清空渠道的值。加上时间保证回显渠道的值是在清空之后
            this.form.fx_customers_chanel_id = this.row.fx_customers_chanel_id
          }, 100)
          this.form.shop_level = this.row.shop_level // 店铺等级
          this.form.wwid = this.row.wwid // 旺旺Id
          this.form.seller_shop_shop_link = this.row.seller_shop_shop_link // 店铺链接
          this.form.remark = this.row.remark // 备注

          /**
           *  合同号
           */
          this.formdata.contract_list = [
            {
              id: '',
              is_overdue: 0
            }
          ]
          if (this.row.contractInfoList) {
            this.row.contractInfoList.forEach(item => {
              this.formdata.contract_list.unshift(item)
            })
            if (this.row.audit_status === 1) {
              // 在已审核页面对之前接口查询过来的合同禁止删除
              this.formdata.contract_list.forEach(item => {
                item.isAllow = 0
              })
            }
          }

          /**
           *  开票信息
           */
          if (this.row.invoiceInfoList.length !== 0) {
            this.invoiceInfoList_id = this.row.invoiceInfoList[0].id // 开票信息id
            this.form.bank_name = this.row.invoiceInfoList[0].bank_name // 开户银行
            this.form.bank_no = this.row.invoiceInfoList[0].bank_no // 开户账号
            this.form.enterprise_phone = this.row.invoiceInfoList[0].enterprise_phone // 企业电话
            this.form.enterprise_address = this.row.invoiceInfoList[0].enterprise_address // 企业地址
          }

          /**
           *  主体信息
           */
          // 公司名称
          // 法人姓名
          this.form.legal_person_name = this.row.legal_person_name
          this.form.legal_person_id_card = this.row.legal_person_id_card // 身份证号 法人身份证号
          if (this.row.enterprises_type === 0) {
            // 是否境内外
            this.form.enterprises_type = '境内'
          } else if (this.row.enterprises_type === 1) {
            this.form.enterprises_type = '境外'
          }
          this.form.registration_no = this.row.registration_no // 注册号/统一社会信用代码
          this.form.registration = this.row.registration // 注册地
          this.form.period_start = this.row.period_start // 营业时间起
          this.form.period_end = this.row.period_end // 营业时间止
          // 是否是一般纳税人
          this.form.is_general_tax = this.row.is_general_tax
          if (this.form.is_general_tax === 1) {
            this.form.is_general_tax = '是'
          } else {
            this.form.is_general_tax = '否'
          }
          // 显示主体属性
          if (this.row.name_type === 0) {
            this.form.name_type = '公司'
          } else if (this.row.name_type === 1) {
            this.form.name_type = '个人'
          }
          this.form.business_license = this.row.business_license // 营业执照图片
          this.form.qualification = this.row.qualification // 一般纳税人资质证明

          // 回显附件
          if (this.row.uploadFileList) {
            const fileArr = []
            this.row.uploadFileList.forEach(item => {
              if (item.file_url) {
                fileArr.push(item.file_url)
              }
            })
            this.business_license = fileArr.toString()
          }

          // 联系人信息
          this.$refs.contact_info.tableData = this.row.contactsInfoList
          // 收货地址信息
          this.$refs.receive_address.tableData = this.row.receiverInfoList
          // 驳回原因
          this.approval_remarks = this.row.approval_remarks
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    async getInfo() {
      // 售后类型
      await this.handleGetBaseDataByCodetype('fx_customers_chanel_id', 'chanelArrList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then((res) => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 请求下拉菜单的数据
    handleGetInfo() {
      GetOptionGroup().then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          data.forEach(item => {
            if (item.name === 'platform') {
              this.chanelArr = item.options
            } else if (item.name === 'shop_level') {
              this.shop_levelArr = item.options
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 上传附件
    uopladFile(val) {
      this.business_license = val
    },
    // 点击保存数据
    submitApply(type) {
      this.$refs['form'].validate(valid => {
        if (valid) {
          // this.loading = true
          type < 1 && this.$emit('update:saveLoading', true)
          type > 0 && this.$emit('update:saveAndSubmitLoading', true)
          // 组装合同列表中参数
          this.contractInfoList = []
          this.contractList = [] // 列表存储非代打款协议的合同号
          this.ddkMastercontractList = [] // 列表存储代打款协议的主合同号
          this.formdata.contract_list.forEach(item => {
            if (item.contract_tag !== 'daidakuan') {
              this.contractList.push(item.contract_no)
            } else {
              this.ddkMastercontractList.push(item.master_contract_no)
            }
            if (item.id !== '') {
              const contractObject = {
                contract_no: item.contract_no,
                master_contract_no: item.master_contract_no,
                contract_id: item.id,
                country_type: item.country_type,
                pay_account_list: item.pay_account_list
              }
              this.contractInfoList.push(contractObject)
            }
          })
          if (this.formdata.contract_list.length > 1) {
            const isInclude = this.arrIncludes(this.contractList, this.ddkMastercontractList)
            if (!isInclude) {
              this.$message({
                type: 'error',
                message: '合同中未包含代打款协议的主合同！'
              })
              this.$emit('update:saveLoading', false)
              this.$emit('update:saveAndSubmitLoading', false)
              return false
            }
          }
          // 组装上传附件的参数
          this.business_license_arr = []
          this.business_licenseArr = []

          if (this.business_license.split(',').length > 1) {
            this.business_licenseArr = this.business_license.split(',')
          } else {
            this.business_licenseArr.push(this.business_license)
          }
          this.business_licenseArr.forEach(item => {
            const business_license = {
              file_url: item
            }
            this.business_license_arr.push(business_license)
          })

          const params = {
            is_SaveAndSubmit: type,
            // 版本号
            record_id: this.form.record_id,
            fx_seller_id: this.$route.query.id ? this.$route.query.id : null,
            approval_remarks: this.row.approval_remarks ? this.row.approval_remarks : '',
            cooperation_status: this.row.cooperation_status ? this.row.cooperation_status : '',
            audit_status: this.row.audit_status ? this.row.audit_status : '',
            // 客户主体id
            erpa_company_archive_id: this.form.erpa_company_archive_id,
            seller_nickname: this.form.seller_nickname,
            seller_shop: this.form.seller_shop,
            platform_id: this.form.platform_id,
            chanel: this.form.chanel,
            fx_customers_chanel_id: this.form.fx_customers_chanel_id,
            shop_level: this.form.shop_level,
            wwid: this.form.wwid,
            seller_shop_shop_link: this.form.seller_shop_shop_link,
            remark: this.form.remark,
            // 合同号
            contractInfoList: this.contractInfoList,
            is_invoice_info: this.form.is_invoice_info === true ? 1 : 0,
            // 开票信息
            invoiceInfoList: [
              {
                id: this.invoiceInfoList_id, // 开票信息id
                bank_name: this.form.bank_name,
                bank_no: this.form.bank_no,
                enterprise_phone: this.form.enterprise_phone,
                enterprise_address: this.form.enterprise_address
              }
            ],
            // 上传附件信息
            uploadFileList: this.business_license_arr,
            // 联系人信息数组
            contactsInfoList: this.$refs.contact_info.tableData,
            // 收货人信息
            receiverInfoList: this.$refs.receive_address.tableData
          }
          AddSeller(params).then(res => {
            this.$emit('update:saveLoading', false)
            this.$emit('update:saveAndSubmitLoading', false)
            if (res.data.res_status_code === '0') {
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                path: 'sellerListNew',
                query: {
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  // backUrl: 'compensationTrack'
                }
              })
              if (this.row.audit_status === 0) {
                // this.$parent.getList()
              }
              // this.loading = false
            } else {
              // this.loading = false
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    /**
     * @description: 判断数组是否包含另外一个数组的元素
     * @param {*}
     * @return {*}
     */
    arrIncludes(arr1, arr2) {
      // if (arr1.length > 0 && arr2.length <= 0) {
      //   return false
      // }
      return arr2.every(val => arr1.includes(val))
    },
    // 点击tab栏
    handleClick(tab, event) {
      console.log(tab, event)
    },
    // 点击可以修改客户网名
    change_nickname(type) {
      this.visible = true
      if (type === 'seller_nickname') {
        this.changeTitle = '变更客户网名'
        this.show_seller_nickname = true
        this.Form.seller_nickname = this.form.seller_nickname
      } else {
        this.changeTitle = '变更店铺名称'
        this.show_seller_nickname = false
        this.Form.seller_shop = this.form.seller_shop
      }
    },
    submit(type) {
      this.$refs['Form'].validate(valid => {
        if (valid) {
          this.visible = false
          if (type === 'seller_nickname') {
            this.form.seller_nickname = this.Form.seller_nickname
          } else {
            this.form.seller_shop = this.Form.seller_shop
          }
        }
      })
    },
    /**
     * @description: 关联纸质合同
     * @return {*}
     */
    linkPaperContract() {
      this.linkVisible = true
      this.getCompanyRelation()
      this.linkFormData = Object.assign({}, {
        erpa_company_archive_id: this.form.erpa_company_archive_id, // 主体ID
        fx_seller_id: this.$route.query.id || null, // 分销商Id
        pay_account_list: [
          // {
          //   account_name: '', // 打款人,
          //   account_no: '', // 银行账号
          //   is_relation: '' // 关系
          // }
        ]
        // file_type: 1 // 1 线上 2线下
      })
    },
    /**
     * @description: 获取合同信息
     * @param {*}
     * @return {*}
     */
    getContractInfo() {
      const params = {
        contract_no: this.linkFormData.contract_no,
        fx_seller_id: this.$route.query.id ? this.$route.query.id : null
      }
      GetRelationContract(params).then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          if (data) {
            const { file_type, pay_account_list, master_contract_no_list } = data
            this.linkFormData = data
            if (file_type > 1 && (!pay_account_list || pay_account_list.length <= 0)) {
              this.addOneMoreRules()
            }

            // 初始化主合同信息
            this.$set(this.linkFormData, 'id', '')
            this.$set(this.linkFormData, 'master_contract_no', '')
            if (master_contract_no_list.length === 1) {
              const { name, code } = master_contract_no_list[0]
              this.$set(this.linkFormData, 'id', code)
              this.$set(this.linkFormData, 'master_contract_no', name)
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取打款关系数据源
     * @param {*}
     * @return {*}
     */
    getCompanyRelation() {
      GetCompanyRelation().then(res => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          this.payAccountRelationList = data
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 绑定合同校验
     * @param {*}
     * @return {*}
     */
    submitLinkContract() {
      this.$refs['linkForm'].validate((valid) => {
        if (valid) {
          const params = Object.assign(this.linkFormData, {})
          const { esign_flow_list, pay_account_list } = params
          params['erpa_company_archive_id'] = this.form.erpa_company_archive_id
          CheckPayAccount(params).then(res => {
            if (res.data.res_status_code === '0') {
              const { res_content } = res.data
              if (res_content) {
                const len = this.formdata.contract_list && this.formdata.contract_list.length
                const cpList = this.formdata.contract_list
                cpList[len - 1] = {
                  master_contract_no: params['master_contract_no'],
                  ...esign_flow_list[0],
                  pay_account_list: pay_account_list
                }
                this.$set(this.formdata, 'contract_list', cpList)
                this.formdata.contract_list.push({
                  id: '',
                  contract_module_type: 1,
                  is_overdue: 0,
                  contract_no: '',
                  esign_name: '',
                  country_type: ''
                })
                this.linkVisible = false
              }
              this.$message({
                type: res_content ? 'success' : 'error',
                message: res_content ? '合同校验成功' : '合同校验失败'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    /**
     * @description: 新增一条规则
     * @param {type}
     * @return {type}
     */
    addOneMoreRules() {
      const pay_account_list = this.linkFormData.pay_account_list || []
      // if (pay_account_list.length >= 5) {
      //   this.$message({
      //     type: 'warning',
      //     message: '最多创建5条规则'
      //   })
      //   return
      // }
      pay_account_list.push({
        account_name: '', // 打款人,
        account_no: '', // 银行账号
        is_relation: '' // 关系
      })
      this.$set(this.linkFormData, 'pay_account_list', pay_account_list)
    },
    /**
     * @description: 删除当前规则
     * @param {type}
     * @return {type}
     */
    removeOneRules(index) {
      const rule_list = this.linkFormData.pay_account_list
      rule_list.splice(index, 1)
    },
    /**
     * @description: 改变关系后为关系赋值
     * @param {*}
     * @return {*}
     */
    changeRelation(data, item) {
      const { name, value } = data
      item['is_relation_name'] = this.payAccountRelationList.filter(item => item.value == data)[0]['name']
      // item['is_relation_name'] = name
      // item['is_relation'] = value
    },
    /**
     * @description: 改变主合同号
     * @param {*} data
     * @param {*} item
     * @return {*}
     */
    changeMainContractCode(data, item) {
      item['master_contract_no'] = this.linkFormData.master_contract_no_list.filter(item => item.code == data)[0]['name']
    }
  }
}
</script>
<style scoped lang='scss'>
.title {
  font-size: 16px;
  font-weight: 700;
  // margin: 15px 0px;
  padding-top: 20px;
}
.info_title {
  display: flex;
}
.line {
  margin-left: 15px;
  margin-top: 7px;
  width: 90%;
  border-top: 1px solid black;
}
.form_flex {
  // width: 80%;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
}
.form_flex div {
  flex: 1;
}
.ruleForm {
  margin-top: 15px;
}
.check {
  margin: 15px 10px;
}
.lince_img {
  width: 120px;
  height: 120px;
}
.lince_img img {
  width: 100%;
  max-height: 120px;
  max-height: 120px;
}
.el_form_flex {
  display: flex;
  flex: 1;
}

/deep/ .main_body_content {
  padding: 8px 15px;
}
/deep/ .flex_around_center{
  display: block
}
.rebateRules-container {
  color: #606266;
  .rebateRules-container-opt-button {
  }
  /deep/ .el-form-item--mini {
    display: inline-block;
    margin-right: 10px;
  }
}
/deep/.linkContractClass {
  .el-divider--horizontal {
    float: left
  }

}
/deep/.primary-btn.is-disabled {
    background-color: rgba(19, 193, 159, 0.5)!important;
    border-color: rgba(19, 193, 159, 0.5)!important
}
.margin-right-20 {
    margin-right: 20px;
}

/deep/.selectgroup .el-select {
  width: 88%;
}
</style>
