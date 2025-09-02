<template>
  <div>
    <el-dialog
      :title="'添加商品'"
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      top="2vh"
      width="1130px"
    >
      <div class="filter-container">
        <el-input
          v-trim
          v-model="listQuery.goods_no"
          placeholder="货品编码"
          clearable
          filterable
          class="filter-item"
          style="width: 150px;"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-trim
          v-model="listQuery.warehouse_name"
          placeholder="仓库名称"
          clearable
          filterable
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter"
        />
        <el-select
          v-trim
          v-model="listQuery.myclass_name"
          class="filter-item "
          style="width: 180px; "
          filterable
          multiple
          collapse-tags
          clearable
          placeholder="分类"
          @keyup.enter.native="handleFilter"
        >
          <el-option
            v-for="item in classNameList"
            :key="item.value"
            :label="item.name"
            :value="item.name"
          />
        </el-select>
        <el-select
          v-trim
          v-model="listQuery.mybrand_name"
          :loading="selectLoading"
          :remote-method="handleRemoteMethod"
          class="filter-item "
          style="width: 200px;"
          remote
          filterable
          multiple
          collapse-tags
          clearable
          placeholder="品牌"
          @keyup.enter.native="handleFilter"
        >
          <el-option
            v-for="item in brandLsit"
            :key="item.brand_code"
            :label="item.brand_name"
            :value="item.brand_code"
          />
        </el-select>
        <el-select
          v-trim
          v-model="listQuery.dept_id"
          class="filter-item "
          style="width: 200px; margin-right: 10px; "
          filterable
          clearable
          placeholder="所属部门"
          @keyup.enter.native="handleFilter"
        >
          <el-option
            v-for="item in department"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
        <el-button
          type="primary"
          icon="el-icon-search"
          class="filter-item"
          @click="handleFilter"
        />
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        stripe
        fit
        highlight-current-row
        style="width: 100%;"
        height="400"
      >
        <el-table-column
          label="货品编码"
          align="left"
          prop="wdt_spec_no"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="货品名称"
          align="left"
          prop="goods_name"
          width="300"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="分类"
          align="left"
          prop="class_name"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.class_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="品牌"
          align="left"
          prop="brand_name"
          width="130"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="所属部门"
          align="left"
          prop="dept_name"
          width="70"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.dept_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="可发库存"
          align="right"
          width="60"
          prop="avaliable_stock "
        >
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_stock }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="待审核量"
          align="right"
          width="60"
          prop="stockin_order_num "
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_order_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="近7天销量"
          align="right"
          prop="stockin_seven_sales"
          width="70"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_seven_sales }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="近14天销量"
          align="right"
          prop="stockin_fourteen_sales"
          width="90"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_fourteen_sales }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="right" prop="" width="100">
          <template slot-scope="scope">
            <el-button
              v-waves
              class="filter-item"
              @click="handleAddGoods(scope.row)"
            >参与调拨</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
    </el-dialog>
    <el-dialog
      :title="allotTitle"
      :visible.sync="dialogallotVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="500px"
    >
      <el-form
        v-loading="loading"
        ref="send"
        :model="formdata"
        :rules="formrules"
        label-position="right"
        label-width="120px"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="调拨数量" prop="goods_count">
              <el-input
                v-trim
                v-model="formdata.goods_count"
                style="width:300px;"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogallotVisible = false">取消</el-button>
        <el-button
          :loading="btnLoading"
          type="primary"
          @click="handleAddAllot()"
        >确定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetAdditionGoods } from '@/api/intelligentAllocation/transferBillList'
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import _ from 'lodash'
export default {
  name: 'TransferBillAddGoods',
  directives: { waves },
  components: {
    Pagination
  },
  props: {
    addformdata: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      loading: false,
      listLoading: true, // 加载loading
      dialogVisible: false,
      dialogallotVisible: false,
      selectLoading: false,
      btnLoading: false,
      listQuery: {
        dept_id: '', // 不确定
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],
      classNameList: [],
      brandLsit: [],
      allotTitle: '',
      formdata: {},
      formrules: {
        goods_count: [
          { required: true, message: '请填写调拨数量', trigger: 'blur' }
        ]
      },
      row: {},
      department: [] // 所属部门
    }
  },
  mounted() {},
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.myclass_name) {
        this.listQuery.class_name = this.listQuery.myclass_name.join(',')
      } else {
        this.listQuery.class_name = ''
      }
      if (this.listQuery.mybrand_name) {
        this.listQuery.brand_name = this.listQuery.mybrand_name.join(',')
      } else {
        this.listQuery.brand_name = ''
      }

      this.addformdata.exclude_order_no = this.addformdata.order_no
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetAdditionGoods({ ...this.listQuery, ...this.addformdata }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list
            this.field_conf = response.data.res_content.field_conf
            this.total = response.data.res_content.total_count
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
              duration: '5000'
            })
          }
        }
      )
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'pretransfer_goods_group_qhyl' }).then(
        res => {
          if (res.data.res_status_code == 0) {
            this.classNameList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
              duration: '5000'
            })
          }
        }
      )
      //  所属部门
      GetBaseDataByCodetype({ codetype: 'PreTransferWarningDept' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.department = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    handleRemoteMethod(query) {
      if (query == '') return
      this.selectLoading = true
      const debounce = _.debounce(() => {
        GetBrandList({ brand_name: query }).then(res => {
          if (res.data.res_status_code == 0) {
            this.selectLoading = false
            this.brandLsit = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message,
              duration: '5000'
            })
          }
        })
      }, 500)
      debounce()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleOpen() {
      this.dialogVisible = true
      this.getList()
    },
    handleAddGoods(row) {
      this.$set(this.formdata, 'goods_count', '')
      this.dialogallotVisible = true
      this.allotTitle = row.goods_name
      this.row = row
    },
    handleAddAllot() {
      this.$refs.send.validate(valid => {
        if (valid) {
          this.btnLoading = true
          this.row.goods_count = this.formdata.goods_count
          this.$emit('handleAddAllot', this.row)
          this.dialogallotVisible = false
          this.btnLoading = false
        } else {
          return false
        }
      })
    }
  }
}
</script>
