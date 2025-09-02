<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.dingtalk_id" placeholder="钉钉/飞书审批单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.template_name" placeholder="合同模板名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.esign_template_type" clearable filterable placeholder="模板类型" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in templateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.template_type" clearable filterable placeholder="类别" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.tag" clearable filterable placeholder="标签" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in tagList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.user_name" placeholder="使用人" clearable filterable style="width: 100px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.offline" :true-label="2" :false-label="0" label="是否显示纸质合同模板" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves v-if="checkPermissionByMeta('addBtn',this.$route.meta.page_functions)=='9'" class="filter-item hasIcon-btn primary-btn" type="primary" round icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="钉钉/飞书审批单号" sortable="custom" width="180" prop="dingtalk_id" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.dingtalk_id }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同模板名称" sortable="custom" width="300" prop="name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="类别" sortable="custom" width="80" prop="type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.type }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同模板文件" sortable="custom" width="100" prop="url" align="left">
        <template slot-scope="scope">
          <a v-if="scope.row.url" :href="scope.row.url" target="view_window">
          <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
        </template>
      </el-table-column>
      <el-table-column label="标签" sortable="custom" width="100" prop="tag" align="center">
        <template slot-scope="scope">
          <el-tag>{{ scope.row.tag }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="模板类型" sortable="custom" width="100" prop="template_type_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.template_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="使用人" sortable="custom" width="140" prop="user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :min-width="220" label="描述" sortable="custom" show-overflow-tooltip prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" sortable="custom" width="160" prop="create_user" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user }}</span><br/>
          <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" sortable="custom" width="160" prop="update_user" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user }}</span><br/>
          <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>评论</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-setting" @click.native="setUpSignature(activeTableRow)">
          <span>设置签署区</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="checkPermissionByMeta('pdfPageEdit',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-setting" @click.native="setUpCanfill(activeTableRow)">
          <span>设置成可填充</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleRelation(activeTableRow)">
          <span>对应关系</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 合同新增模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleAdd" :append-to-body="true" title="新增" width="800px" top="5vh">
      <el-form ref="formAdd" :model="formAdd" :rules="rulesAdd" class="ruleFormAdd" label-position="right" label-width="130px">
        <el-form-item label="模板类型" prop="esign_template_type">
          <el-select v-trim v-model="formAdd.esign_template_type" clearable filterable placeholder="模板类型" style="width: 90%;" @change="changeTemplate">
            <el-option v-for="item in templateTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formAdd.esign_template_type === '1'" label="钉钉/飞书审批单号" prop="dingtalk_id">
          <el-input v-trim v-model="formAdd.dingtalk_id" placeholder="请输入钉钉/飞书审批单号" style="width:90%;"/>
        </el-form-item>
        <el-form-item label="合同类别" prop="contract_type">
          <el-select v-trim v-model="formAdd.contract_type" placeholder="请选择合同类别" style="width:90%;">
            <el-option v-for="item in typeList" :key="item.code" :label="item.description" :value="item.code"/>
          </el-select>
        </el-form-item>
        <el-form-item label="合同标签" prop="tag">
          <el-select v-trim v-model="formAdd.tag" placeholder="请选择合同标签" style="width:90%;">
            <el-option v-for="item in tagList" :key="item.code" :label="item.description" :value="item.code"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formAdd.esign_template_type === '1'" label="使用人" prop="user">
          <el-select
            v-trim
            v-model="formAdd.user"
            :remote-method="remoteGetUser"
            filterable
            remote
            reserve-keyword
            multiple
            placeholder="请选择使用人"
            style="width:90%;">
            <el-option
              v-for="item in usernameList"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="合同模板上传" prop="file_url">
          <UploadFile :files="formAdd.file_url" :filenames="formAdd.file_name" :accepted-files="'.pdf,.html'" :max-files="9999" :disabled="true" :is-allow="true" @changeFileName="changeFileName" @changeFile="changeFile"/>
        </el-form-item>
        <el-form-item label="">
          <el-table ref="tableFileName" :data="listFileName" :height="200" border fit stripe highlight-current-row style="width: 90%;" header-cell-class-name="headerstyle">
            <el-table-column label="合同模板名称" prop="file_name" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.file_name" placeholder="请输入合同名称"/>
              </template>
            </el-table-column>
            <el-table-column label="合同模板文件" prop="file_url" align="center">
              <template slot-scope="scope">
                <a v-if="scope.row.file_url" :href="BASE_CDN_API+scope.row.file_url" target="view_window">
                <svg-icon class-name="link" icon-class="link" /> 点击查看</a>
              </template>
            </el-table-column>
            <el-table-column v-if="checkPermissionByMeta('pdfPageEdit',this.$route.meta.page_functions)=='9'" label="页码数" prop="pdf_page" align="center">
              <template slot-scope="scope">
                <el-input-number v-trim :controls="false" :min="0" :precision="0" v-model="scope.row.pdf_page" placeholder="页码数" class="w100 text-left"/>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item label="描述" prop="remark">
          <el-input v-trim :rows="3" v-model="formAdd.remark" type="textarea" placeholder="请输入描述内容" style="width:90%;"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAdd = false">取 消</el-button>
        <el-button :disabled="flagRepeat" type="primary" @click="handleAddSave">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 评论流程图模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleComment" :append-to-body="true" title="评论" width="700px">
      <el-timeline v-loading="commentflag" style="padding-left: 80px;">
        <el-timeline-item v-for="(activity, index) in activities" :key="index" :timestamp="parseTime(activity.comment_time)">
          {{ activity.content }}
        </el-timeline-item>
      </el-timeline>
    </el-dialog>
    <!-- 设置签署区 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleSetSign" :append-to-body="true" title="设置签署区" top="0vh" width="80%">
      <div class="setSign">
        <el-row :gutter="20">
          <!-- 左侧甲方乙方 -->
          <el-col :span="15">
            <div>
              <el-divider content-position="left">甲方</el-divider>
              <el-button v-waves class="filter-item" type="primary" @click="handleAddFirst">新增甲方签署区</el-button>
              <el-table ref="tableFirst" :data="signatoryA" :height="285" border fit stripe highlight-current-row style="width:100%;margin-top:10px;" header-cell-class-name="headerstyle">
                <el-table-column width="100" label="操作" align="center">
                  <template slot-scope="scope">
                    <el-button size="mini" type="danger" @click="handleDeleteFirst(scope.$index, scope.row)">删除</el-button>
                  </template>
                </el-table-column>
                <el-table-column label="盖章区名称" min-width="200" prop="name" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="X轴" width="140" prop="x" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.x" placeholder="请输入坐标" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="Y轴" width="140" prop="y" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.y" placeholder="请输入坐标" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="页码" width="140" prop="pageindex" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.pageindex" placeholder="请输入页码" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="关键字" width="170" prop="word" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim :disabled="scope.row.disedit" v-model="scope.row.word" placeholder="请输入关键字" @blur="handleGetxyToWard(1,scope.row)" />
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <div>
              <el-divider content-position="left">乙方</el-divider>
              <el-button v-waves class="filter-item" type="primary" @click="handleAddB">新增乙方签署区</el-button>
              <el-table ref="tableB" :data="signatoryB" :height="285" border fit stripe highlight-current-row style="width:100%;margin-top:10px;" header-cell-class-name="headerstyle">
                <el-table-column width="100" label="操作" align="center">
                  <template slot-scope="scope">
                    <el-button size="mini" type="danger" @click="handleDeleteB(scope.$index, scope.row)">删除</el-button>
                  </template>
                </el-table-column>
                <el-table-column label="盖章区名称" min-width="200" prop="name" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="X轴" width="140" prop="x" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.x" placeholder="请输入坐标" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="Y轴" width="140" prop="y" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.y" placeholder="请输入坐标" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="页码" width="140" prop="pageindex" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.pageindex" placeholder="请输入页码" @blur="handleViewToxy" />
                  </template>
                </el-table-column>
                <el-table-column label="关键字" width="170" prop="word" align="center">
                  <template slot-scope="scope">
                    <el-input v-trim :disabled="scope.row.disedit" v-model="scope.row.word" placeholder="请输入关键字" @blur="handleGetxyToWard(1,scope.row)" />
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-col>
          <el-col :span="8">
            <el-divider content-position="center">预览</el-divider>
            <div v-loading="iframeLoading" element-loading-text="正在生成预览文件，请稍后..." element-loading-spinner="el-icon-loading" element-loading-background="rgba(0, 0, 0, 0.8)">
              <iframe :src="url" width="100%" height="700" frameborder="0"></iframe>
            </div>
          </el-col>
        </el-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleSetSign = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveSetSign">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 设置关联关系 -->
    <Relation v-if="openRelation" ref="relation" :active-table-row="activeTableRow" @closeEmit="handleClose"/>

  </div>
</template>
<script>
import {
  GetTemplateType, // 获取模板类型
  GetTemplateList, // 获取模板列表
  AddTemplate, // 新增合同模板
  GetDingTalkComment, // 评论列表接口
  GetTemplateTag, // 标签得options得接口
  RemoveTemplate, // 删除模板
  GetTemplateSignArea, // 设置签署区回显
  previewSignArea, // 预览的接口
  getKeyWordPos, // 根据关键字请求xyz
  saveSignArea, // 保存的接口
  ModifyData
} from '@/api/contractSign'
import { GetBaseData } from '@/api/common'
import { GetUserList } from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import Relation from './components/Relation'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { debounce } from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ContractTemplate',
  components: { Pagination, UploadFile, Contextmenu, Relation },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      activeTableRow: {},
      commentflag: true,
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        offline: 0 // 0代表电子合同，2代表纸质合同电子都有
      }, // 搜索条件
      tagList: [], // 标签list
      list: [],
      typeList: [], // 类别
      // 新增合同模板
      dialogVisibleAdd: false,
      formAdd: {
        esign_template_type: '',
        user_ids: '',
        user: '',
        dingtalk_id: '', // 钉钉/飞书审批单号
        contract_type: '', // 合同类别
        file_url: '', // 合同模板地址
        file_name: '', // 合同模板名称
        remark: '', // 备注
        tag: '' // 标签
      },
      rulesAdd: {
        esign_template_type: [
          { required: true, message: '请选择模板类型', trigger: 'change' }
        ],
        dingtalk_id: [
          { required: true, message: '请输入钉钉/飞书审批单号', trigger: 'blur' }
        ],
        user: [
          { required: true, message: '请选择使用人', trigger: 'change' }
        ],
        contract_type: [
          { required: true, message: '请选择合同类别', trigger: 'change' }
        ],
        tag: [{ required: true, message: '请选择合同标签', trigger: 'change' }],
        file_url: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      dialogVisibleComment: false,
      activities: [],
      flagRepeat: false, // 新增确定避免重复
      listFileName: [], // 合同名称列表
      dialogVisibleSetSign: false, // 设置签署区
      signatoryA: [], // 签署区甲方
      signatoryB: [], // 签署区乙方
      url: '', // 预览的url
      iframeLoading: false, // 预览loading
      templateTypeList: Object.freeze([]), // 模板类型
      usernameList: Object.freeze([]), // 使用人
      openRelation: false
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      GetBaseData({ codetypes: 'esign_template_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.templateTypeList = response.data.res_content.esign_template_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetTemplateType().then(res => {
        if (res.data.res_status_code == 0) {
          this.typeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetTemplateTag().then(res => {
        if (res.data.res_status_code == 0) {
          this.tagList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetTemplateList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async remoteGetUser(query) {
      if (query !== '') {
        await this.getUserName(query)
      } else {
        this.usernameList = []
      }
    },
    getUserName: debounce(async function(query) {
      // 调用后台接口方法
      await GetUserList({ user_name: query, page_size: 999999, page_no: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.usernameList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    }, 700),
    // 设置签署区
    setUpSignature(row) {
      this.dialogVisibleSetSign = true
      this.$nextTick(() => {
        this.iframeLoading = true
        GetTemplateSignArea({
          templateid: row.id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.iframeLoading = false
            const data = res.data.res_content
            this.signatoryA = data.signatoryA || []
            this.signatoryB = data.signatoryB || []
            this.url = data.url
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 甲方乙方新增签署取
    handleABAdd(signatory, text) {
      let obj = {}
      const len = signatory.length
      if (len == 0) {
        obj = {
          name: `${text}盖章区1`,
          x: 0,
          y: 0,
          pageindex: 1,
          word: '',
          disedit: false
        }
      } else {
        const str = signatory[len - 1].name
        const index =
          Number(str.substring(str.indexOf('区') + 1, str.length)) + 1
        obj = {
          name: `${text}盖章区${index}`,
          x: 0,
          y: 0,
          pageindex: 1,
          word: '',
          disedit: false
        }
      }
      signatory.push(obj)
    },
    // 新增甲方签署区
    handleAddFirst() {
      this.handleABAdd(this.signatoryA, '甲方')
    },
    // 甲方删除按钮
    handleDeleteFirst(index, row) {
      const i = this.signatoryA.indexOf(row)
      if (i !== -1) {
        this.signatoryA.splice(i, 1)
      }
      this.handleViewToxy()
    },
    // 新增乙方签署区
    handleAddB() {
      this.handleABAdd(this.signatoryB, '乙方')
    },
    // 乙方删除按钮
    handleDeleteB(index, row) {
      const i = this.signatoryB.indexOf(row)
      if (i !== -1) {
        this.signatoryB.splice(i, 1)
      }
      this.handleViewToxy()
    },
    // 根据x轴，y轴生成预览文件
    async handleViewToxy() {
      this.iframeLoading = true
      await previewSignArea({
        templateid: this.activeTableRow.id,
        signatoryA: this.signatoryA,
        signatoryB: this.signatoryB
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.iframeLoading = false
          this.url = res.data.res_content.url
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据关键字生成xy轴
    handleGetxyToWard(type, row) {
      getKeyWordPos({
        templateid: this.activeTableRow.id,
        type,
        word: row.word,
        name: row.name
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.$set(row, 'x', data.x)
          this.$set(row, 'y', data.y)
          this.$set(row, 'pageindex', data.pageindex)
          // 请求预览
          this.handleViewToxy()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 设置签署区确定按钮
    handleSaveSetSign() {
      // 判断是否甲方和乙方是否有填
      if (this.signatoryA.length <= 0 || this.signatoryB <= 0) {
        return this.$message({
          type: 'error',
          message: '请先完善甲方和乙方签署区内容'
        })
      }
      const params = {
        templateid: this.activeTableRow.id,
        signatoryA: this.signatoryA,
        signatoryB: this.signatoryB
      }
      saveSignArea(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功'
          })
          this.getList()
          this.dialogVisibleSetSign = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 评论
    handleLook(row) {
      this.dialogVisibleComment = true
      this.commentflag = true
      GetDingTalkComment({
        dingtalk_id: row.dingtalk_id
      }).then(res => {
        this.commentflag = false
        if (res.data.res_status_code == 0) {
          this.activities = res.data.res_content
        } else {
          this.activities = []
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确认删除此合同模板?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          RemoveTemplate({
            template_id: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.getList()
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
            message: '已取消删除'
          })
        })
    },
    changeTemplate() {
      this.$nextTick(() => {
        this.$refs['formAdd'].clearValidate()
      })
    },
    // 点击新增按钮
    handleAdd() {
      this.dialogVisibleAdd = true
      this.$nextTick(() => {
        this.$refs['formAdd'].resetFields()
        this.$set(this.formAdd, 'user_ids', '')
        this.listFileName = []
      })
    },
    // 点击新增确定按钮
    handleAddSave() {
      this.$refs['formAdd'].validate(valid => {
        if (valid) {
          this.flagRepeat = true
          if (this.formAdd.esign_template_type === '1') { this.$set(this.formAdd, 'user_ids', this.formAdd.user.join(',')) }
          AddTemplate({
            ...this.formAdd,
            file: this.listFileName
          }).then(res => {
            this.flagRepeat = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogVisibleAdd = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    setUpCanfill() {
      ModifyData({
        action_name: 'set_canfill',
        template_id: this.activeTableRow.id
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
    // 打开对应关系
    handleRelation() {
      this.openRelation = true
      this.$nextTick(() => { this.$refs['relation'].open() })
    },
    //
    handleClose() {
      this.openRelation = false
    },
    // 上传合同模板
    changeFile(i) {
      this.formAdd.file_url = i
    },
    // 合同模板上传名称
    changeFileName(i) {
      this.formAdd.file_name = i
      this.listFileName = []
      if (this.formAdd.file_name) {
        const fileUrl = this.formAdd.file_url.split(',')
        const fileUrlName = this.formAdd.file_name.split(',')
        fileUrl.forEach((item, index) => {
          const obj = {}
          obj.file_url = item
          obj.file_name = fileUrlName[index].slice(
            0,
            fileUrlName[index].indexOf('.pdf')
          )
          this.listFileName.push(obj)
        })
      }
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

<style scoped>
</style>

