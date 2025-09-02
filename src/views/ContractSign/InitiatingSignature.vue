<template>
  <div>
    <!-- 发起签署 -->
    <el-form ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="140px">
      <el-row style="padding:20px">
        <el-col :span="24">
          <el-card shadow="hover">
            <div slot="header">
              <span>发起签署</span>
            </div>
            <div>
              <el-form-item label="合同名称" prop="name">
                <el-input v-trim :disabled="status == 4" v-model="ruleForm.name" placeholder="请输入合同名称" maxlength="50" show-word-limit class="w100"/>
              </el-form-item>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="合同金额" prop="contract_amout">
                    <el-input v-trim :disabled="status == 4" v-model="ruleForm.contract_amout" placeholder="请输入合同金额" type="number" style="width:300px;"/>
                  </el-form-item>
                </el-col>

                <el-col :span="8">
                  <el-form-item label="合同开始日期" prop="start_sign_time">
                    <span style="width:20px;">
                      <el-tooltip content="此处填写合同中的开始时间" placement="top">
                        <i class="el-icon-info"></i>
                      </el-tooltip>
                    </span>
                    <el-date-picker v-trim :disabled="status == 4" v-model="ruleForm.start_sign_time" :clearable="false" type="date" placeholder="合同开始时间" value-format="yyyy-MM-dd" style="width: 280px;"/>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="合同到期日期" prop="expire_time">
                    <span style="width:20px;">
                      <el-tooltip content="此处填写合同中的到期时间，合同到期后，则合同终止" placement="top">
                        <i class="el-icon-info"></i>
                      </el-tooltip>
                    </span>
                    <el-date-picker v-trim :disabled="status == 4" v-model="ruleForm.expire_time" :clearable="false" type="date" placeholder="合同到期日期" value-format="yyyy-MM-dd" style="width: 280px;"/>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="签署截止日期" prop="stop_sign_time">
                    <span style="width:20px;">
                      <el-tooltip content="合同签署截止日期，若未在截止日期签署完成，合同签署流程将过期，需重新发起审核" placement="top">
                        <i class="el-icon-info"></i>
                      </el-tooltip>
                    </span>
                    <el-date-picker v-trim :disabled="status == 4" v-model="ruleForm.stop_sign_time" :clearable="false" type="date" placeholder="签署截止日期" value-format="yyyy-MM-dd" style="width: 280px;"/>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-form-item label="合同模板" prop="template_ids">
                  <el-button v-waves :disabled="status ? (status != 1 && status != 12 && status != 5):false" class="filter-item" type="primary" icon="el-icon-plus" @click="handleSeleTemplate">选择模板</el-button>
                </el-form-item>
              </el-row>

              <el-form-item label="">
                <el-table ref="tableTemplate" :data="tableTemplateList" :height="200" border fit stripe highlight-current-row header-cell-class-name="headerstyle">
                  <el-table-column width="180" label="操作" align="center" fixed>
                    <template slot-scope="scope">
                      <el-button :disabled="scope.row.canfill == 0 || (status ? (status != 1 && status != 5 && status != 8 && status != 12):false)||scope.row.template_type=='3'&&listSignatory.length==0" size="mini" type="primary" @click="handleFillTemplate(scope.row)">
                        <el-tooltip v-if="scope.row.template_type=='3'" placement="top">
                          <div slot="content">请先选择签署方,再来填写模板</div>
                        <i class="el-icon-info"></i>          </el-tooltip>
                        填充模板</el-button>
                      <el-button :disabled="status ? (status != 1 && status != 12 && status != 5):false" size="mini" type="danger" @click="handleDeleteTemplate(scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                  <el-table-column label="合同名称" width="260" prop="name" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="类别" width="140" prop="type" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.type }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="预览" width="140" prop="url" align="left">
                    <template slot-scope="scope">
                      <a v-if="scope.row.url" :href="scope.row.template_type=='3'&&scope.row.esign_fileid?BASE_API+scope.row.url:scope.row.url" target="view_window">
                      <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
                    </template>
                  </el-table-column>
                  <el-table-column label="标签" width="130" prop="tag" align="left">
                    <template slot-scope="scope">
                      <el-tag>{{ scope.row.tag }}</el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column label="描述" min-width="160" prop="remark" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.remark }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-form-item>
              <el-form-item label="仅浏览附件" prop="attach_urls">
                <UploadFile :files="ruleForm.attach_urls" :accepted-files="'.pdf'" :max-files="9999" :disabled="true" :is-allow="status == 4 ? false : true" @changeFile="changeFile"/>
              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <!-- 参与角色 -->
      <el-row style="padding:20px">
        <el-col :span="24">
          <el-card shadow="hover">
            <div slot="header">
              <span>参与角色</span>
            </div>
            <div>
              <el-alert v-if="autoSingDisabled" title="注意" description="合同模板存在没有设置签署区数据，无法自动落章" type="error" effect="dark" style="margin:0 0 10px 0;"/>
              <el-form-item label="签署方">
                <p style="margin:0">
                  <el-button v-waves :disabled="status ? (status != 1 && status != 12 && status != 5):false" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddSignatory">新增</el-button>
                  <el-checkbox v-trim v-for="item in auto_sign_company" :key="item.company.id" :disabled="autoSingDisabled" v-model="item.has_checked" style="margin-left:10px;" @change="handleChangeAutoSing($event,item)">{{ item.company.orgname }}</el-checkbox>
                </p>
                <el-table ref="tableSignatory" :data="listSignatory" :height="200" border fit stripe highlight-current-row style="margin-top:10px;width: 100%;" header-cell-class-name="headerstyle">
                  <el-table-column width="180" label="操作" align="center" fixed>
                    <template slot-scope="scope">
                      <el-button v-if="!scope.row.auto_sign" :disabled="status ? (status != 1 && status != 12 && status != 5) :false" size="mini" @click="handleEditSignatory(scope.$index, scope.row)">编辑</el-button>
                      <el-button v-if="!scope.row.auto_sign" :disabled="status ? (status != 1 && status != 12 && status != 5):false" size="mini" type="danger" @click="handleDeleteSignatory(scope.$index, scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                  <el-table-column label="角色名称" width="110" prop="roleName" align="left" fixed>
                    <template slot-scope="scope">
                      <span>{{ scope.row.roleName }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :min-width="240" label="姓名" prop="name" align="left" fixed>
                    <template slot-scope="scope">
                      <div class="flex_between_center">
                        <div>
                          <span>{{ scope.row.name }}</span>
                          <a v-if="scope.row.verify_url" :href="scope.row.verify_url" target="_blank">
                            <span style="text-decoration: underline;color:#4D939F;cursor:pointer">实名认证</span>
                          </a>
                        </div>
                        <div>
                          <span v-if="scope.row.sign_type == 1" title="个人">
                            <svg-icon class-name="personalText" style="font-size:20px;vertical-align: middle;" icon-class="personalText" />
                          </span>
                          <span v-if="scope.row.sign_type == 2" title="企业">
                            <svg-icon class-name="enterpriseText" style="font-size:20px;vertical-align: middle;" icon-class="enterpriseText" />
                          </span>
                          <i v-if="scope.row.verify_url" class="el-icon-more addcolor" title="待认证"></i>
                          <i v-else class="el-icon-success minuscolor" title="认证通过"></i>
                          <i v-if="scope.row.verify_url" class="el-icon-refresh addcolor cp" title="重新生成实名认证链接" @click="refreshVerify(scope.row)"></i>
                        </div>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="手机号" width="110" prop="mobile" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.mobile | capitalPhone }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="邮箱" width="180" prop="email" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.email | capitalEmail }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="公司名称" width="140" prop="orgname" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.orgname }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="工商注册号/企业信用代码" width="160" prop="orgno" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.orgno }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="所需企业章" width="130" prop="seal" align="left">
                    <template slot-scope="scope">
                      <span v-if="scope.row.seal == 1">企业章 / 法定代表人章</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="备注" width="200" prop="remark" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.remark }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-form-item>
              <!-- 抄送方 -->
              <el-form-item label="抄送方">
                <p style="margin:0">
                  <el-button v-waves :disabled="status ? (status != 1 && status != 12 && status != 5):false" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddCopy">新增</el-button>
                </p>
                <el-table ref="tableSignatory" :data="listCopy" :height="200" border fit stripe highlight-current-row style="margin-top:10px;width: 100%;" header-cell-class-name="headerstyle">
                  <el-table-column width="180" label="操作" align="center">
                    <template slot-scope="scope">
                      <el-button :disabled="status ? (status != 1 && status != 12 && status != 5) : false" size="mini" @click="handleEditCopy(scope.$index, scope.row)">编辑</el-button>
                      <el-button :disabled="status ? (status != 1 && status != 12 && status != 5) : false" size="mini" type="danger" @click="handleDeleteCopy(scope.$index, scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                  <el-table-column label="姓名" width="180" prop="name" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="手机号" width="180" prop="mobile" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.mobile }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="邮箱" width="240" prop="email" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.email }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :min-width="160" label="备注" prop="remark" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.remark }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-form-item>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-form>
    <!-- 签署方 -->
    <AeSignCommon :open="openSignatory" :ae="ae" :sign-edit-row="signEditRow" :offline="0" @closeEmit="handleClose" @signComfirmValue="handleSignComfirmValue"/>
    <!-- 抄送方 -->
    <CopyParty :ae-copy="aeCopy" :open-copy="openCopy" :copy-edit-row="copyEditRow" @closeEmit="handleCloseCopy" @copyComfirmValue="handleCopyComfirmValue"/>
    <!-- 模板弹框 -->
    <SeleTemplate :open="openTemplate" :offline="0" :source="1" :copy-template-list="tableTemplateList" @AddTemplateList="handleAddTemplateList" @closeEmit="handleCloseTemplate"/>
    <!-- 填充模板的表单 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleFill" :append-to-body="true" title="填充模板" top="0vh" width="80%">
      <el-row :gutter="20">
        <template v-if="templateType!=='3'">
          <el-col :span="7">
            <div style="min-height:750px;overflow:auto">
              <el-form ref="formataFill" :model="formataFill" class="ruleFormFill" label-position="right" label-width="130px">
                <div style="max-height:750px;overflow-y:auto">
                  <el-form-item v-for="(item) in formataFill.dynamicList" :label="item.name" :key="item.type">
                    <el-input v-trim :placeholder="'请输入'+item.name" v-model="item.value" style="width:85%;" @change="getContract"/>
                  </el-form-item>
                </div>
              </el-form>

            </div>
          </el-col>
          <el-col :span="7">
            <!-- 如果是分销合同模板的智能填充 -->
            <div v-if="templateid==fx_special_contract_no">
              <el-button type="primary" icon="el-icon-d-arrow-left" @click="handleSmartFill4FX">智能填充</el-button>
              <span style="color:red">*分销专用</span>
            </div>
            <div v-if="templateid==fx_special_contract_no" style="margin:10px 0;">
              <el-input v-trim v-model="fillTextarea4FX" type="textarea" rows="10"/>
            </div>
            <div>
              <el-button type="primary" icon="el-icon-d-arrow-left" @click="handleSmartFill">智能填充</el-button>
              <span style="color:red">（如需使用智能填充功能，请严格按照格式填写）</span>
            </div>
            <div style="margin-top:10px;">
              <el-input v-trim v-model="fillTextarea" type="textarea" rows="18"/>
            </div>
          </el-col>
        </template>
        <template v-if="templateType=='3'">
          <el-col :span="14">
            <div >
              <ESignFill ref="ESignFill" :template-conf="formataFill" :contract-info="ruleForm" :signatory-list="listSignatory" @handleChangeTemplate="handleChangeTemplate"/>
            </div>

          </el-col>
        </template>

        <el-col v-loading="iframeLoading" :span="10" element-loading-text="加载中..." element-loading-spinner="el-icon-loading" element-loading-background="rgba(0, 0, 0, 0.8)">
          <iframe :src="templateType=='3'&&esign_fileid?BASE_API+previewUrl:previewUrl" width="600px" height="750px"></iframe>
        </el-col>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleFill = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveFill">确 定</el-button>
      </span>
    </el-dialog>
    <div class="detail_bottom">
      <el-col :span="24" class="pd20_0 flex_center_center">
        <back :t="parent_t" :pn="parent_name" link="listofContracts"/>
        <el-button :disabled="status ? (status != 1 && status != 12 && status != 5) : false" style="margin: 0 0 0 30px;" type="primary" @click="handleLaunch(1)">发起</el-button>
        <el-button :disabled="status ? (status != 1 && status != 12 && status != 5) : false" style="margin: 0 0 0 30px;" type="primary" @click="handleSave(2)">保存</el-button>
      </el-col>
    </div>
  </div>
</template>
<script>
import {
  SaveFlow, // 保存和发起按钮
  GetFlowInfo, // 编辑回显
  GetTemplateFillList, // 填充模板接口
  FillTemplateArea,
  ModifyData // 填充保存的接口
} from '@/api/contractSign'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import { handleSetValue } from '@/utils/contract'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import AeSignCommon from './components/AeSignCommon' // 签署方
import CopyParty from './components/CopyParty' // 抄送方
import SeleTemplate from './components/SeleTemplate' // 模板选择
import ESignFill from './components/ESignFill' // 填充
import Back from '@/components/Back'
export default {
  name: 'InitiatingSignature',
  components: {
    Pagination,
    UploadFile,
    AeSignCommon,
    CopyParty,
    Back,
    SeleTemplate,
    ESignFill
  },
  directives: { waves },
  filters: {
    capitalPhone(value) {
      if (!value) return ''
      const s = value.substr(0, 3)
      const t = value.substr(value.length - 4)
      return s + '****' + t
    },
    capitalEmail(value) {
      if (!value) return ''
      const s = value.substr(0, 1)
      const t = value.substr(value.indexOf('@') - 1)
      return s + '*********' + t
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    const validatePass = (rule, value, callback) => {
      const reg = /((^[1-9]\d*)|^0)(\.\d{1,2}){0,1}$/
      if (value === '') {
        callback(new Error('请输入合同金额'))
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的数字金额'))
      } else {
        callback()
      }
    }
    return {
      iframeLoading: false, // 加载模板的loading
      tableTemplateList: [], // 模板list
      dialogVisibleFill: false, // 填充模板模态框
      templateid: '', // 记录填充模板的id
      templateType: '', // 填充模板的类型
      formataFill: {
        dynamicList: []
      }, // 动态填充模板的内容
      fx_special_contract_no: '',
      ruleForm: {
        id: null, // id
        name: '', // name
        attach_urls: '', // 文件id
        signatory_list: [], // 签署方列别
        copier_list: [], // 抄送人id
        contract_amout: '', // 合同金额
        stop_sign_time: this.handleSetDate(), // 签署截止日期
        expire_time: this.handleSetExpire(), // 合同到期日期
        start_sign_time: this.handleSetNow(),
        action_type: null // 区分是发起还是保存
      },
      rules: {
        name: [{ required: true, message: '请输入合同名称', trigger: 'blur' }],
        contract_amout: [
          { validator: validatePass, required: true, trigger: 'blur' }
        ],
        stop_sign_time: [
          { required: true, message: '请选择签署截止日期', trigger: 'change' }
        ],
        expire_time: [
          { required: true, message: '请选择合同到期日期', trigger: 'change' }
        ],
        start_sign_time: [
          { required: true, message: '请选择合同开始日期', trigger: 'change' }
        ]
      },
      typeList: [],
      autoDrop: '', //! 上海缙嘉自动落章
      listSignatory: [], // 签署方列表
      listCopy: [], // 抄送方
      openSignatory: false, // 签署方新增打开
      openTemplate: false, // 打开模板框
      signEditRow: {}, // 签署方编辑传入的数据
      copyEditRow: {}, // 抄送方传过来的数据
      openCopy: false, // 抄送方打开
      ae: null, // 点击签署方新增1或者编辑2
      aeCopy: null, // 点击抄送方新增1或者编辑2
      roleNameList: [
        '甲方',
        '乙方',
        '丙方',
        '丁方',
        '戊方',
        '己方',
        '庚方',
        '辛方',
        '壬方',
        '癸方',
        '子',
        '丑',
        '寅',
        '卯',
        '辰',
        '巳',
        '午',
        '未',
        '申',
        '酉',
        '戌',
        '亥'
      ], // 角色名称list
      parent_t: this.$route.query.parent_t || +new Date(),
      parent_name: this.$route.query.parent_name,
      flowid: null,
      status: null,
      previewUrl: '',
      BASE_API: process.env.ENV_CONFIG == 'dev' || process.env.ENV_CONFIG == 'sit'
        ? JSON.parse(localStorage.getItem('baseApiData'))
          ? JSON.parse(localStorage.getItem('baseApiData')).api_address.replace('api/', '')
          : process.env.BASE_API.replace('api/', '')
        : process.env.BASE_API.replace('api/', ''),
      esign_fileid: '',
      fillTextarea: '', // 智能填充的文本域
      auto_sign_company: [], //! 自动落章
      autoSingDisabled: false, // 自动落章禁用
      fillTextarea4FX:
        '客户姓名：\n身份证号码：\n联系电话（确认可以收到短信签署合同）：\n联系地址：\n销售区域和渠道：\n支付宝认证姓名/银行账户户名：\n支付宝/银行名称：\n支付宝账号/银行账号：\n电子邮箱：\n保证金：\n扣除保证金：\n'
    }
  },
  async created() {
    // if (this.$route.query.flowid) {
    this.flowid = this.$route.query.flowid || 0
    this.status = this.$route.query.status || ''
    GetBaseDataByCodetype({
      codetype: 'fx_special_contract'
    }).then(res => {
      if (res.data.res_status_code == 0) {
        if (res.data.res_content.length > 0) {
          this.fx_special_contract_no = res.data.res_content[0].value
        }
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    })
    await this.getDetail()
    // }
  },
  methods: {
    parseTime,
    amountFormat, handleSetValue,
    //! 选择自动落章change事件
    handleChangeAutoSing(val, item) {
      // 如果是勾上就插入一条到签署方中，如果取消就删除
      if (val) {
        //! 判断模板列表是否都已经设置了签署区才能勾上 tableTemplateList
        const tableTemplateList = this.tableTemplateList
        const flag = tableTemplateList.every(obj => obj.hasSetArea === true)
        if (flag) {
          const data = Object.assign({}, item.company)
          const len = this.listSignatory.length
          data.roleName = this.roleNameList[len] // 角色
          this.listSignatory.push(data)
        } else {
          // 存在没有设置签署区的，手动置为false
          this.$message({
            type: 'error',
            message: '合同模板存在没有设置签署区，无法自动落章！'
          })
          this.$set(item, 'has_checked', false)
        }
      } else {
        // 遍历所有签署方找出取消得那条
        this.listSignatory.forEach(a => {
          // 先找出自动落章得，再匹配其中得id
          if (a.auto_sign) {
            if (a.id === item.company.id) {
              const index = this.listSignatory.indexOf(a)
              if (index !== -1) {
                this.listSignatory.splice(index, 1)
              }
            }
          }
        })
        // 删除后重新排序
        this.listSignatory.forEach((item, index) => {
          this.$set(item, 'roleName', this.roleNameList[index])
        })
      }
    },
    // 设置合同截至日期30天之后
    handleSetDate() {
      return this.parseTime(
        new Date(new Date(new Date()).setDate(new Date().getDate() + 30)),
        '{y}-{m}-{d}'
      )
    },
    // 设置合同到期日期一年之后
    handleSetExpire() {
      const d2 = new Date()
      d2.setFullYear(d2.getFullYear() + 1)
      d2.setDate(d2.getDate() - 1)
      return this.parseTime(d2, '{y}-{m}-{d}')
    },
    // 设置当天
    handleSetNow() {
      return this.parseTime(
        new Date(new Date(new Date()).setDate(new Date().getDate())),
        '{y}-{m}-{d}')
    },
    // 选择模板的按钮
    handleSeleTemplate() {
      this.openTemplate = true
    },
    // 合同从里面的选择添加外面的列表中
    handleAddTemplateList(list) {
      this.tableTemplateList = [...this.tableTemplateList, ...list]
      this.handleAutoSignTemplate(this.tableTemplateList)
    },
    // 删除选择的模板
    handleDeleteTemplate(obj) {
      const index = this.tableTemplateList.indexOf(obj)
      if (index != -1) {
        this.tableTemplateList.splice(index, 1)
      }
      this.handleAutoSignTemplate(this.tableTemplateList)
    },
    //! 判断选择模板后是否全部已经设置签署区
    handleAutoSignTemplate(list) {
      this.autoSingDisabled = list.some(item => item.hasSetArea === false)
    },
    // 点击填充模板按钮
    handleFillTemplate(row) {
      this.dialogVisibleFill = true
      this.$set(this, 'templateid', row.id)
      this.$set(this, 'previewUrl', row.url)
      this.$set(this, 'templateType', row.template_type)
      this.$set(this, 'esign_fileid', row.esign_fileid)
      // 填充模板动态请求
      this.$nextTick(() => {
        let list = []
        let str = '' // 文本域的赋值
        // 先判断表格数据是否含有templateFillArea这个字段看是否已经填充过了
        if (row.templateFillArea) {
          this.formataFill.dynamicList = row.templateFillArea
          list = row.templateFillArea
          list.forEach((item, index) => {
            if (index != list.length - 1) {
              str += item.name + '：' + item.value + '\n'
            } else {
              str += item.name + '：' + item.value
            }
          })
          this.fillTextarea = str
          if (this.templateType === '3') {
            this.$nextTick(() => {
              this.$refs['ESignFill'].getParseData()
            })
          }
        } else {
          GetTemplateFillList({
            templateid: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.formataFill.dynamicList =
                res.data.res_content.templateFillArea
              // 获取并进行智能填充的值
              list = res.data.res_content.templateFillArea
              list.forEach((item, index) => {
                if (index != list.length - 1) {
                  str += item.name + '：' + '\n'
                } else {
                  str += item.name + '：'
                }
              })
              this.fillTextarea = str
              if (this.templateType === '3') {
                this.$nextTick(() => {
                  this.$refs['ESignFill'].getParseData()
                })
              }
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
    // 智能填充按钮，将文本域的值填充到左边文本框中
    handleSmartFill() {
      const list = this.fillTextarea.split('\n')
      const newArr = []
      list.forEach((item, index) => {
        const data = item.split('：')
        const obj = {}
        obj.name = data[0]
        obj.value = data[1]
        newArr.push(obj)
      })
      try {
        // 根据Key值去匹配
        this.formataFill.dynamicList.forEach((item, index) => {
          for (let i = 0; i <= newArr.length - 1; i++) {
            if (item.name === newArr[i].name) {
              this.$set(item, 'value', newArr[i].value)
              break
            }
          }
        })
        // 智能提交后刷新右侧预览
        this.getContract()
      } catch (err) {
        this.$message({
          type: 'error',
          message: '获取文本框内容不正确，请仔细核对，重新填写'
        })
      }
    },
    handleSmartFill4FX() {
      const list = this.fillTextarea4FX.split('\n')
      const fillTextareaList = this.fillTextarea.split('\n')
      const newArr = []
      const fillTextareaArr = []
      list.forEach((item, index) => {
        const data = item.split('：')
        const obj = {}
        obj.name = data[0]
        obj.value = data[1]
        newArr.push(obj)
      })
      fillTextareaList.forEach((item, index) => {
        const data = item.split('：')
        const obj = {}
        obj.name = data[0]
        obj.value = data[1]
        fillTextareaArr.push(obj)
      })
      try {
        // 根据Key值去匹配
        newArr.forEach((item, index) => {
          for (let i = 0; i < fillTextareaArr.length; i++) {
            if (item.name == '客户姓名') {
              if (
                fillTextareaArr[i].name == '客户姓名' ||
                fillTextareaArr[i].name == '乙方姓名' ||
                fillTextareaArr[i].name == '联系人' ||
                fillTextareaArr[i].name == '乙方签字'
              ) {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '身份证号码') {
              if (fillTextareaArr[i].name == '身份证号码') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '联系电话（确认可以收到短信签署合同）') {
              if (
                fillTextareaArr[i].name == '客户联系电话' ||
                fillTextareaArr[i].name == '联系人电话'
              ) {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '联系地址') {
              if (
                fillTextareaArr[i].name == '客户联系地址' ||
                fillTextareaArr[i].name == '联系地址'
              ) {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '销售区域和渠道') {
              if (fillTextareaArr[i].name == '销售区域和渠道') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '支付宝认证姓名/银行账户户名') {
              if (fillTextareaArr[i].name == '银行账户户名') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '支付宝/银行名称') {
              if (fillTextareaArr[i].name == '银行名称') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '支付宝账号/银行账号') {
              if (fillTextareaArr[i].name == '银行账号') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '电子邮箱') {
              if (fillTextareaArr[i].name == '电子邮箱') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '保证金') {
              if (fillTextareaArr[i].name == '保证金') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (item.name == '扣除保证金') {
              if (fillTextareaArr[i].name == '保证金额金额') {
                this.$set(fillTextareaArr[i], 'value', item.value)
              }
            }
            if (fillTextareaArr[i].name == '合同起始日期') {
              this.$set(
                fillTextareaArr[i],
                'value',
                parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
              )
            }
            if (fillTextareaArr[i].name == '合同终止日期') {
              this.$set(
                fillTextareaArr[i],
                'value',
                parseTime(
                  new Date(new Date().getTime() + 364 * 24 * 60 * 60 * 1000),
                  '{y}-{m}-{d}'
                )
              )
            }
            if (fillTextareaArr[i].name == '甲方签署日期') {
              this.$set(
                fillTextareaArr[i],
                'value',
                parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
              )
            }
            if (fillTextareaArr[i].name == '乙方签署日期') {
              this.$set(
                fillTextareaArr[i],
                'value',
                parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
              )
            }
          }
        })
        let fillTextarea = ''
        fillTextareaArr.forEach(element => {
          fillTextarea =
            fillTextarea + element.name + '：' + element.value + '\n'
        })
        this.fillTextarea = fillTextarea
        this.handleSmartFill()
      } catch (err) {
        this.$message({
          type: 'error',
          message: '获取文本框内容不正确，请仔细核对，重新填写'
        })
      }
    },
    // 实时刷数据
    getContract() {
      this.iframeLoading = true
      FillTemplateArea({
        templateid: this.templateid,
        templateFillArea: this.formataFill.dynamicList
      }).then(res => {
        this.iframeLoading = false
        if (res.data.res_status_code == 0) {
          const obj = res.data.res_content
          this.tableTemplateList.forEach(item => {
            if (item.id === this.templateid) {
              this.$set(item, 'url', obj.url) // 赋值地址
              this.$set(item, 'esign_fileid', obj.esign_fileid) // 标识
              this.$set(item, 'templateFillArea', this.formataFill.dynamicList) // 添加模板的内容
            }
          })
          this.$set(this, 'esign_fileid', obj.esign_fileid)
          this.$set(this, 'previewUrl', obj.url) // 赋值地址
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 填充模板保存按钮
    handleSaveFill() {
      this.$message({
        type: 'success',
        message: '操作成功！'
      })
      this.dialogVisibleFill = false
    },
    // 关闭模板框
    handleCloseTemplate(e) {
      this.openTemplate = e
    },
    changeFile(i) {
      this.ruleForm.attach_urls = i
    },
    // 新增签署方传入子组件1代表新增
    handleAddSignatory() {
      this.ae = 1
      this.openSignatory = true
    },
    handleClose(e) {
      this.openSignatory = e
    },
    //! 签署方点击新增编辑确定传过来的值
    handleSignComfirmValue(obj) {
      let flag = true // true代表新增，false代表编辑
      // 添加到父列表中去遍历一遍
      this.listSignatory.forEach(item => {
        if (item.roleName == obj.roleName) {
          flag = false
          this.$set(item, 'roleName', obj.roleName)
          this.$set(item, 'id', obj.id)
          this.$set(item, 'name', obj.name)
          this.$set(item, 'idno', obj.idno)
          this.$set(item, 'mobile', obj.mobile)
          this.$set(item, 'email', obj.email)
          this.$set(item, 'remark', obj.description)
          this.$set(item, 'sign_type', obj.signatory_type)
          this.$set(item, 'orgname', obj.org_name)
          this.$set(item, 'orgno', obj.org_no)
          this.$set(item, 'seal', obj.seal)
          this.$set(item, 'verify_url', obj.verify_url) // 实名认证url
          this.$set(item, 'legal_idno', obj.legal_idno)
          this.$set(item, 'legal_name', obj.legal_name)
          this.$set(item, 'legal_mobile', obj.legal_mobile)
          this.$set(item, 'auto_sign', obj.auto_sign) //! 判断是手动添加还是自动落章
        }
      })
      if (flag) {
        const len = this.listSignatory.length
        const data = {}
        data.roleName = this.roleNameList[len] // 角色
        data.id = obj.id // id
        data.name = obj.name // name
        data.idno = obj.idno // 身份证号
        data.mobile = obj.mobile
        data.email = obj.email
        data.remark = obj.description
        data.sign_type = obj.signatory_type
        data.orgname = obj.org_name
        data.orgno = obj.org_no
        data.seal = obj.seal;
        (data.verify_url = obj.verify_url), // 实名认证url
        (data.legal_idno = obj.legal_idno) // 法人身份证；
        data.legal_name = obj.legal_name // 法人姓名
        data.legal_mobile = obj.legal_mobile // 法人姓名
        data.auto_sign = obj.auto_sign //! 判断是手动添加还是自动落章
        this.listSignatory.push(data)
      }
    },
    // 编辑签署方
    handleEditSignatory(index, row) {
      this.ae = 2
      // 传入当前数据列表
      this.signEditRow = Object.assign({}, row)
      this.openSignatory = true
    },
    // 删除签署方
    handleDeleteSignatory(index, row) {
      this.listSignatory.splice(index, 1) // 将当前数据进行删除，然后重新排列
      this.listSignatory.forEach((item, index) => {
        this.$set(item, 'roleName', this.roleNameList[index])
      })
    },
    // 新增抄送方
    handleAddCopy() {
      this.aeCopy = 1
      this.openCopy = true
    },
    handleCloseCopy(e) {
      this.openCopy = e
    },
    //! 抄送方新增确定传过来的值
    handleCopyComfirmValue(obj) {
      let flag = true // true代表新增，false代表编辑
      // 添加到父列表中去遍历一遍
      this.listCopy.forEach(item => {
        if (item.roleName == obj.roleName) {
          flag = false
          this.$set(item, 'roleName', obj.roleName)
          this.$set(item, 'id', obj.id)
          this.$set(item, 'name', obj.name)
          this.$set(item, 'mobile', obj.mobile)
          this.$set(item, 'email', obj.email)
          this.$set(item, 'remark', obj.remark)
        }
      })
      if (flag) {
        const len = this.listCopy.length
        const data = {}
        data.roleName = this.roleNameList[len] // 角色
        data.id = obj.id // id
        data.name = obj.name // name
        data.mobile = obj.mobile
        data.email = obj.email
        data.remark = obj.remark
        this.listCopy.push(data)
      }
    },
    // 编辑抄送方
    handleEditCopy(index, row) {
      this.aeCopy = 2
      // 传入当前数据列表
      this.copyEditRow = Object.assign({}, row)
      this.openCopy = true
    },
    // 删除抄送方
    handleDeleteCopy(index, row) {
      this.listCopy.splice(index, 1) // 将当前数据进行删除，然后重新排列
      this.listCopy.forEach((item, index) => {
        this.$set(item, 'roleName', this.roleNameList[index])
      })
    },
    //! 另外入口进来编辑按钮 以及新增时候新增
    async getDetail() {
      await GetFlowInfo({
        flowid: this.flowid,
        status: this.status
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          // 如果是发起flowid为0，只取自动落章得部分
          if (this.flowid === 0) {
            this.auto_sign_company = data.auto_sign_company
          } else {
            this.tableTemplateList = data.template_list || [] // 模板
            this.ruleForm.name = data.name // 名称
            this.ruleForm.id = this.flowid // 行id
            this.ruleForm.attach_urls = data.attach_list
              ? data.attach_list.join(',')
              : '' // 附件上传
            this.ruleForm.contract_amout = data.contract_amout ? data.contract_amout : 0// 合同金额
            this.ruleForm.expire_time = data.expire_time ? data.expire_time : this.handleSetExpire() // 合同到期
            this.ruleForm.stop_sign_time = data.stop_sign_time ? data.stop_sign_time : this.handleSetDate() // 截止日期
            this.ruleForm.start_sign_time = data.start_sign_time ? data.start_sign_time : this.handleSetNow()
            // 处理签署方列表和抄送人列表
            const listSignatory = data.signatory_list || []
            const listCopy = data.copy_list || []
            listSignatory.forEach((item, index) => {
              this.$set(item, 'roleName', this.roleNameList[index])
            })
            listCopy.forEach((item, index) => {
              this.$set(item, 'roleName', this.roleNameList[index])
            })
            this.listSignatory = listSignatory
            this.listCopy = listCopy
            this.auto_sign_company = data.auto_sign_company
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 发起按钮
    handleLaunch() {
      this.handleCommonLS(1, '发起')
    },
    // 保存按钮
    handleSave() {
      this.handleCommonLS(2, '保存')
    },
    // 发起和保存公用方法
    handleCommonLS(action_type, text) {
      this.ruleForm.action_type = action_type
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.tableTemplateList.forEach(element => {
            if (element.template_type === '3') {
              if (element.templateFillArea) {
                element.templateFillArea.forEach(a => {
                  if (a.type === 'esignField') {
                    a = this.handleSetValue(a, this.ruleForm, this.listSignatory)
                  }
                })
              }
            }
          })
          const params = Object.assign({}, this.ruleForm)
          params.template_list = this.tableTemplateList // 整个模板的列表值
          params.signatory_list = this.listSignatory
          params.copier_list = this.listCopy
          params.file_type = 1 // 1代表线上，2代表线下
          if (params.template_list.length <= 0) {
            return this.$message({
              type: 'error',
              message: '请先选择合同模板！'
            })
          }
          let flagTemplate = false
          let flagAutoSing = false // 判断是否存在未设置签署区
          // 判断是否全部填充
          params.template_list.forEach(item => {
            if (item.canfill == 1 && !item.esign_fileid) {
              flagTemplate = true
            }
            if (!item.hasSetArea) {
              flagAutoSing = true
            } // 表示存在没有设置签署区
          })
          if (flagTemplate) {
            return this.$message({
              type: 'error',
              message: '存在未填充的模板，请先进行填充！'
            })
          }
          let flagFinall = false
          if (params.signatory_list.length <= 0) {
            return this.$message({
              type: 'error',
              message: '请先增加签署方！'
            })
          } else {
            // 判断签署方中如果没有设置签署区，但是存在已经勾上自动落章的就gg
            params.signatory_list.forEach(item => {
              if (item.auto_sign) {
                if (flagAutoSing) {
                  flagFinall = true
                }
              }
            })
          }
          if (flagFinall) {
            return this.$message({
              type: 'error',
              message: '合同模板存在没有设置签署区，且有自动落章操作，请核对！'
            })
          }
          if (this.status == 5) {
            params.id = 0
          }
          this.$confirm(`确认${text}?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              const loading = this.$loading({
                lock: true,
                text: `正在${text}中，请稍等...`,
                spinner: 'el-icon-loading',
                background: 'rgba(0, 0, 0, 0.7)'
              })
              SaveFlow(params).then(res => {
                loading.close()
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: `${text}成功！`
                  })
                  this.$store.dispatch('delView', this.$route)
                  this.$router.push({
                    name: 'listofContracts',
                    query: {
                      t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view\
                    }
                  })
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          return false
        }
      })
    },
    // 刷新实名认证链接
    refreshVerify(row) {
      ModifyData({
        action_name: 'set_verify_url',
        idno: row.idno,
        client_org: row.orgname
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 更新模板
    handleChangeTemplate(i) {
      this.formataFill = i
      this.getContract()
    }

  }
}
</script>

<style scoped>
.alertTip {
  display: inline-block;
  background-color: #fdf6ec;
  color: #e6a23c;
  padding: 4px 16px;
  border-radius: 4px;
  opacity: 1;
  margin-left: 30px;
}
.fillTextareaStyle >>> .el-textarea__inner {
  min-height: 710px !important;
}
</style>
