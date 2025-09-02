<template>
  <div class="redParamsSet">
    <div class="filter-container flex_between_center">
      <div>
        <el-select v-trim v-model="listQuery.hr_id" clearable filterable placeholder="红人" class="filter-item wth_200" @keyup.enter.native="handleFilter">
          <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
        </el-select>
        <el-select v-trim v-model="listQuery.share_type" clearable filterable placeholder="分润类型" class="filter-item wth_200" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfo.share_type" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.bill_dimension_type" clearable filterable placeholder="结算维度" class="filter-item wth_200" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baseInfo.bill_dimension_type" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.description" placeholder="条款描述" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      </div>
      <el-button v-waves class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="handleAddBtn">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @sort-change="sortChange">
      <el-table-column label="红人" sortable="custom" width="140" prop="nick_name" align="left"/>
      <el-table-column label="分润类型" sortable="custom" width="175" prop="share_type_name" align="left"/>
      <el-table-column label="结算维度" sortable="custom" width="75" prop="bill_dimension_type_name" align="left"/>
      <el-table-column label="参数范围" sortable="custom" width="420" prop="param_area" align="left"/>
      <el-table-column label="比例范围" sortable="custom" width="170" prop="share_rate_area" align="left"/>
      <el-table-column label="保底金额" sortable="custom" width="75" prop="hr_security_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.hr_security_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="固定分润" sortable="custom" width="75" prop="regular_amount" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.regular_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="条款描述" sortable="custom" show-overflow-tooltip prop="description" align="left"/>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.hr_id" title="操作日志" show-type="text" type="ad_hr_parm_profit_sharing_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增编辑弹窗 -->
    <el-dialog :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="1000px">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="right" label-width="120px">
        <el-form-item label="红人" prop="hr_id">
          <el-select v-trim v-model="formdata.hr_id" clearable filterable placeholder="请选择红人" style="width: 90%;">
            <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="分润类型" prop="share_type">
          <el-select v-trim v-model="formdata.share_type" clearable filterable placeholder="请选择分润类型" style="width: 90%;" @change="handleChangeVal">
            <el-option v-for="item in baseInfo.share_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="结算维度" prop="bill_dimension_type">
          <el-select v-trim v-model="formdata.bill_dimension_type" clearable filterable placeholder="结算维度" class="filter-item" style="width: 90%;" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.bill_dimension_type" :key="+item.value" :label="item.name" :value="+item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="条款描述" prop="description">
          <el-input v-trim v-model="formdata.description" :rows="3" placeholder="请输入条款描述" type="textarea" style="width:90%;"/>
        </el-form-item>
        <!-- 固定分润金额(红人+机构) -->
        <div v-if="aFlag" class="cregularA">
          <el-form-item label="固定金额(红人+机构)" prop="regular_amount">
            <el-input v-trim v-model="formdata.regular_amount" placeholder="请输入固定分润金额(红人+机构)" type="text" style="width:90%;" @keyup.native="handleKeyUp($event)"/>
          </el-form-item>
        </div>
        <!-- 红人比例BJ -->
        <div v-if="bFlag" class="hrsecurB">
          <el-row>
            <el-col :span="24" style="margin-left:50px;">
              <el-col :span="2">
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddListB">新增</el-button>
              </el-col>
              <el-col :span="18">
                <span class="red">
                  （示例1：收入区间：0
                  <=X<5000；分成比例：0.6。 示例2：收入区间：5000 <=X；分成比例：0.5。） </span>
              </el-col>
            </el-col>
          </el-row>
          <el-row v-for="(item,index) in formdata.bList" :key="item.key+index" style="width:90%;margin-top:10px">
            <el-col :span="9">
              <el-form-item label="收入区间" prop="dividingInterval">
                <el-input v-trim v-model="item.dividingInterval" placeholder="收入区间" type="text" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="分成比例" prop="dividingBill">
                <el-input v-trim v-model="item.dividingBill" placeholder="分成比例" type="text" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col v-if="index != 0" :span="7">
              <el-button v-waves style="margin-left:20px;" class="filter-item" type="danger" @click="handleDeleteB(item)">X</el-button>
            </el-col>
          </el-row>
        </div>
        <!-- 红人比例CDEFGH -->
        <div v-if="cdefghFlag" class="hrsecurCdefgh">
          <el-row v-if="ghFlag" style="width:90%">
            <el-form-item label="保底金额" prop="hr_security_amount">
              <el-input v-trim v-model="formdata.hr_security_amount" placeholder="保底金额" type="text" style="width:100%;" @keyup.native="handleKeyUp($event)"/>
            </el-form-item>
          </el-row>
          <el-row style="margin-left:50px;">
            <el-col :span="2">
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddListCD">新增</el-button>
            </el-col>
            <el-col :span="18">
              <span class="red">
                （示例1：收入区间：0
                <=月X<5000；分成比例：0；分润金额：月X。 示例2：收入区间：5000<=月X<10000；分成比例：0；分润金额：5000。 示例3：收入区间：5000<=月X；分成比例：0.5。） </span>
            </el-col>
          </el-row>
          <el-row v-for="(item,index) in formdata.cdefghList" :key="item.key+index" style="width:90%; margin-top:10px">
            <el-col :span="9">
              <el-form-item label="收入区间" prop="dividingInterval">
                <el-input v-trim v-model="item.dividingInterval" placeholder="收入区间" type="text" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="分成比例" prop="dividingBill">
                <el-input v-trim v-model="item.dividingBill" placeholder="分成比例" type="text" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="分成金额" prop="dividingAmount">
                <el-input v-trim v-model="item.dividingAmount" placeholder="分成金额" type="text" style="width:100%;"/>
              </el-form-item>
            </el-col>
            <el-col v-if="index != 0" :span="1">
              <el-button v-waves style="margin-left:20px;" class="filter-item" type="danger" @click="handleDeleteCDEFGH(item)">X</el-button>
            </el-col>
          </el-row>
        </div>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSure">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetHrParmList,
  GetHrParmDetail, // 明细接口
  SaveHrParams // 保存的接口
} from '@/api/media'
import { GetCelebrityByCondition, GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
export default {
  name: 'RedParamsSet',
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableHeight: 0, // 初始高度
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      aFlag: false, // 如果是A 分润金额（红人+机构）
      bFlag: false, // 如果是B
      cdefghFlag: false, // 如果是CDEFGH
      ghFlag: false,
      baseInfo: {},
      titleName: '',
      dialogFormVisible: false,
      formdata: {
        hr_id: '', // 红人id
        share_type: '', // 分润类型
        bill_dimension_type: undefined, // 结算维度
        description: '', // 条款描述
        regular_amount: 0, // 固定分润金额
        hr_security_amount: 0, // 保底金额
        bList: [
          {
            dividingInterval: '',
            dividingBill: 0,
            key: Date.now()
          }
        ], // 如果是B 请选择
        cdefghList: [
          {
            dividingInterval: '',
            dividingBill: 0,
            dividingAmount: 0,
            key: Date.now()
          }
        ] // 如果是CDEFGH第二种方式
      },
      redList: [],
      rules: {
        hr_id: [{ required: true, message: '请选择红人', trigger: 'change' }],
        share_type: [
          { required: true, message: '请输入分润类型', trigger: 'change' }
        ],
        bill_dimension_type: [
          { required: true, message: '请输入结算维度', trigger: 'change' }
        ],
        regular_amount: [
          { required: true, message: '请输入固定分润金额', trigger: 'blur' }
        ],
        hr_security_amount: [
          { required: true, message: '请输入保底金额', trigger: 'blur' }
        ]
      }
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
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    parseTime,
    number_format,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    getInfo() {
      GetCelebrityByCondition({
        is_hr_account: 'Y'
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.redList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      GetBaseData({ codetypes: 'share_type,bill_dimension_type' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.baseInfo = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      GetHrParmList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // b新增
    handleAddListB() {
      this.formdata.bList.push({
        dividingInterval: '',
        dividingBill: '',
        key: Date.now()
      })
    },
    // b删除
    handleDeleteB(item) {
      var index = this.formdata.bList.indexOf(item)
      if (index !== -1) {
        this.formdata.bList.splice(index, 1)
      }
    },
    // cdef新增
    handleAddListCD() {
      this.formdata.cdefghList.push({
        dividingInterval: '',
        dividingBill: '',
        dividingAmount: '',
        key: Date.now()
      })
    },
    // cdefgh删除
    handleDeleteCDEFGH(item) {
      var index = this.formdata.cdefghList.indexOf(item)
      if (index !== -1) {
        this.formdata.cdefghList.splice(index, 1)
      }
    },
    // 选择分润类型
    handleChangeVal(val) {
      this.formdata.bList = [
        {
          dividingInterval: '',
          dividingBill: '',
          key: Date.now()
        }
      ]
      this.formdata.cdefghList = [
        {
          dividingInterval: '',
          dividingBill: '',
          dividingAmount: '',
          key: Date.now()
        }
      ]
      this.formdata.regular_amount = '' // 固定分润金额
      this.formdata.hr_security_amount = '' // 保底金额
      if (val == 'A') {
        this.aFlag = true
        this.bFlag = false
        this.cdefghFlag = false
        this.ghFlag = false
      } else if (['B', 'J'].includes(val)) {
        this.aFlag = false
        this.bFlag = true
        this.cdefghFlag = false
        this.ghFlag = false
      } else if (['C', 'D', 'E', 'F'].includes(val)) {
        this.aFlag = false
        this.bFlag = false
        this.cdefghFlag = true
        this.ghFlag = false
      } else if (['G', 'H'].includes(val)) {
        this.aFlag = false
        this.bFlag = false
        this.cdefghFlag = true
        this.ghFlag = true
      } else {
        this.aFlag = false
        this.bFlag = false
        this.cdefghFlag = false
        this.ghFlag = false
      }
    },
    // 校验小数点
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 新增按钮
    handleAddBtn() {
      this.titleName = '新增'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.aFlag = false
        this.ghFlag = false
        this.bFlag = false
        this.cdefghFlag = false
        this.formdata.bList = [
          {
            dividingInterval: '',
            dividingBill: '',
            key: Date.now()
          }
        ]
        this.formdata.cdefghList = [
          {
            dividingInterval: '',
            dividingBill: '',
            dividingAmount: '',
            key: Date.now()
          }
        ]
      })
    },
    // 编辑按钮
    handleEditBtn(row) {
      this.titleName = '编辑'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        GetHrParmDetail({
          hr_id: row.hr_id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            this.formdata.hr_id = data.hr_id
            this.formdata.share_type = data.share_type
            this.formdata.description = data.description
            this.formdata.bill_dimension_type = data.bill_dimension_type
            this.formdata.regular_amount = data.regular_amount || 0
            this.formdata.hr_security_amount = data.hr_security_amount || 0
            this.formdata.bList = [
              {
                dividingInterval: '',
                dividingBill: 0,
                key: Date.now()
              }
            ]
            this.formdata.cdefghList = [
              {
                dividingInterval: '',
                dividingBill: 0,
                dividingAmount: 0,
                key: Date.now()
              }
            ]

            if (data.share_type == 'A') {
              this.aFlag = true
              this.bFlag = false
              this.cdefghFlag = false
              this.ghFlag = false
            } else if (['B', 'J'].includes(data.share_type)) {
              this.aFlag = false
              this.bFlag = true
              this.cdefghFlag = false
              this.ghFlag = false
              const arr = data.params_list
              const newArr = []
              arr.forEach(item => {
                const obj = {}
                if (item.limit_high_amount == 0) {
                  obj.dividingInterval = item.limit_low_amount + '<=X'
                } else {
                  obj.dividingInterval =
                    item.limit_low_amount + '<=X<' + item.limit_high_amount
                }
                obj.dividingBill = item.hr_share_rate
                obj.key = Date.now()
                newArr.push(obj)
              })
              this.formdata.bList = newArr
            } else if (['C', 'D', 'E', 'F'].includes(data.share_type)) {
              this.aFlag = false
              this.bFlag = false
              this.cdefghFlag = true
              this.ghFlag = false
              const arr = data.params_list
              const newArr = []
              arr.forEach(item => {
                const obj = {}
                if (item.limit_high_amount == 0) {
                  obj.dividingInterval = item.limit_low_amount + '<=X'
                } else {
                  obj.dividingInterval =
                    item.limit_low_amount + '<=X<' + item.limit_high_amount
                }
                obj.dividingBill = item.hr_share_rate
                if (item.monthly_hr_share_amount == 1) {
                  obj.dividingAmount = '月X'
                } else {
                  obj.dividingAmount = item.monthly_hr_share_amount
                }

                obj.key = Date.now()
                newArr.push(obj)
              })
              this.formdata.cdefghList = newArr
            } else if (['G', 'H'].includes(data.share_type)) {
              this.aFlag = false
              this.bFlag = false
              this.cdefghFlag = true
              this.ghFlag = true
              const arr = data.params_list
              const newArr = []
              arr.forEach(item => {
                const obj = {}
                if (item.limit_high_amount == 0) {
                  obj.dividingInterval = item.limit_low_amount + '<=X'
                } else {
                  obj.dividingInterval =
                    item.limit_low_amount + '<=X<' + item.limit_high_amount
                }
                obj.dividingBill = item.hr_share_rate
                if (item.monthly_hr_share_amount == 1) {
                  obj.dividingAmount = '月X'
                } else {
                  obj.dividingAmount = item.monthly_hr_share_amount
                }

                obj.key = Date.now()
                newArr.push(obj)
              })
              this.formdata.cdefghList = newArr
            } else {
              this.aFlag = false
              this.bFlag = false
              this.cdefghFlag = false
              this.ghFlag = false
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 新增编辑保存按钮
    handleSure() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          // 判断分润区间以< 来进行分割
          let data = []
          let params = {}
          let flag = false
          let flag1 = false
          let flag2 = false
          const list = []
          const share_type = this.formdata.share_type // 分润类型
          if (share_type != 'A') {
            if (['B', 'J'].includes(share_type)) {
              data = this.formdata.bList
            } else {
              data = this.formdata.cdefghList
            }
            data.forEach((item, index) => {
              const arr = item.dividingInterval.split('<')
              const obj = {}
              const bill = item.dividingBill
              const amount = item.dividingAmount
              if (!/^0\.\d{1,2}$|^0$|^1$/g.test(bill)) {
                flag1 = true
              }
              if (index == 0 && arr[0] != 0) {
                flag = true
              }
              if (arr.length > 3 || arr.length <= 0 || arr.length == 1) {
                flag = true
              } else if (arr.length == 3) {
                if (
                  isNaN(Number(arr[0])) ||
                  isNaN(Number(arr[2])) ||
                  Number(arr[2]) < Number(arr[0])
                ) {
                  flag = true
                }
              } else if (arr.length == 2) {
                if (isNaN(Number(arr[0]))) {
                  flag = true
                }
              }
              // 第一条数据必须是月x并且比例等于0否则错误
              if (share_type != 'B' && share_type != 'J') {
                if (index == 0) {
                  if (!(amount.indexOf('X') > 0 && Number(bill) == 0)) {
                    flag2 = true
                  }
                }
              }
            })
          }
          if (flag) {
            return this.$message({
              type: 'error',
              message: '请输入正确格式的分润区间！'
            })
          }
          if (flag1) {
            return this.$message({
              type: 'error',
              message: '请输入正确格式的分润比例！'
            })
          }
          if (flag2) {
            return this.$message({
              type: 'error',
              message: '第一阶梯应设定红人分润金额！'
            })
          }
          params = {
            hr_id: this.formdata.hr_id,
            share_type: this.formdata.share_type,
            bill_dimension_type: this.formdata.bill_dimension_type,
            description: this.formdata.description,
            regular_amount: this.formdata.regular_amount,
            hr_security_amount: this.formdata.hr_security_amount
          }
          let arrList = []
          if (['B', 'J'].includes(share_type)) {
            arrList = this.formdata.bList
            arrList.forEach(item => {
              const obj = {}
              const bill = item.dividingBill
              const arr = item.dividingInterval.split('<')
              obj.hr_share_rate = Number(bill)
              obj.comp_share_rate = Number(1 - Number(bill)).toFixed(2) - 0
              if (arr.length == 2) {
                obj.limit_low_amount = Number(arr[0])
                obj.limit_high_amount = 0
              } else if (arr.length == 3) {
                obj.limit_low_amount = Number(arr[0])
                obj.limit_high_amount = Number(arr[2])
              }

              list.push(obj)
            })
            params.params_list = list
          } else if (['C', 'D', 'E', 'F', 'G', 'H'].includes(share_type)) {
            arrList = this.formdata.cdefghList
            arrList.forEach((item, index) => {
              const obj = {}
              const bill = item.dividingBill
              const amount = item.dividingAmount
              const arr = item.dividingInterval.split('<')
              obj.hr_share_rate = 0
              obj.comp_share_rate = 0
              if (arr.length == 2) {
                obj.limit_low_amount = Number(arr[0])
                obj.limit_high_amount = 0
              } else if (arr.length == 3) {
                obj.limit_low_amount = Number(arr[0])
                obj.limit_high_amount = Number(arr[2])
              }
              if (index == 0) {
                obj.monthly_hr_share_amount = 1
                obj.monthly_com_share_amount = 0
              } else {
                if (Number(bill) == 0) {
                  obj.monthly_hr_share_amount = Number(amount)
                  obj.monthly_com_share_amount = 1
                } else {
                  obj.monthly_hr_share_amount = 0
                  obj.monthly_com_share_amount = 0
                  if (
                    index == arrList.length - 1 &&
                    ['E', 'F'].includes(share_type)
                  ) {
                    obj.monthly_hr_share_amount = Number(arr[0])
                  }
                }
                if (index == arrList.length - 1) {
                  obj.hr_share_rate = Number(bill)
                  obj.comp_share_rate = Number(1 - Number(bill)).toFixed(2) - 0
                }
              }

              list.push(obj)
            })
            params.params_list = list
          }
          SaveHrParams(params).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
              this.dialogFormVisible = false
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
    // 排序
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
.hrsecurB {
  max-height: 220px;
  overflow: auto;
}
.red {
  color: red;
}
</style>
