<template>
  <div class="app-container">
    <el-select v-trim v-model="value5" multiple placeholder="请选择">
      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
    </el-select>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      height="600"
      @sort-change="sortChange"
    >
      <el-table-column v-for="(value,key) in header" :label="value.Value" :key="key">
        <template slot-scope="scope">
          <span @click="handleclick(scope.row[key])">{{ scope.row[key].Value }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        fixed="right"
        align="center"
        width="130"
        class-name="small-padding "
      >
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleOpen(scope.row)">+</el-button>
          <el-button type="primary" size="mini" @click="handleOpen(scope.row)">-</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="编辑">
      <div>数据类型：{{ formdata.DataType }}</div>
      <div>值：{{ formdata.Value }}</div>
      <div>格式：{{ formdata.Format }}</div>
      <div>公式：{{ formdata.Formula }}</div>
      <div>提示：{{ formdata.Tip }}</div>
    </el-dialog>
  </div>
</template>
<script>
// import {
//   ConsignmentGoodsList,
//   ConsignmentGoodsStockRecordList
// } from "@/api/consignment";
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'purchaseInventory',
  components: { Pagination },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      total: 0,
      recordtotal: 0,
      listLoading: false, // 加载loading
      listLoading1: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      value5: [],
      options: [
        {
          value: '选项1',
          label: '黄金糕'
        },
        {
          value: '选项2',
          label: '双皮奶'
        },
        {
          value: '选项3',
          label: '蚵仔煎'
        },
        {
          value: '选项4',
          label: '龙须面'
        },
        {
          value: '选项5',
          label: '北京烤鸭'
        }
      ],
      header: [
        {
          CellId: '229787',
          Name: 'header_item',
          Col: 0,
          Row: 0,
          DataType: 'string',
          Value: '店铺号',
          Tip: '',
          Format: '',
          Formula: ''
        },
        {
          CellId: '229788',
          Name: 'row_item',
          Col: 1,
          Row: 0,
          DataType: 'string',
          Value: '店铺名称',
          Tip: '',
          Format: '',
          Formula: ''
        },
        {
          CellId: '229789',
          Name: 'row_item',
          Col: 2,
          Row: 0,
          DataType: 'string',
          Value: '类别',
          Tip: '',
          Format: '',
          Formula: ''
        },
        {
          CellId: '229790',
          Name: 'row_item',
          Col: 3,
          Row: 0,
          DataType: 'string',
          Value: '借记金额',
          Tip: '',
          Format: '',
          Formula: ''
        },
        {
          CellId: '229791',
          Name: 'row_item',
          Col: 4,
          Row: 0,
          DataType: 'string',
          Value: '贷记金额',
          Tip: '',
          Format: '',
          Formula: ''
        }
      ],

      list: [
        [
          {
            CellId: '229792',
            Name: 'shop_no001',
            Col: 0,
            Row: 1,
            DataType: 'string',
            Value: '001',
            Tip: '',
            Format: '',
            Formula: ''
          },

          {
            CellId: '229793',
            Name: 'shop_name',
            Col: 1,
            Row: 1,
            DataType: 'string',
            Value: 'CD|腻娃',
            Tip: '',
            Format: '',
            Formula: ''
          },
          {
            CellId: '229794',
            Name: 'transaction_type',
            Col: 2,
            Row: 1,
            DataType: 'string',
            Value: '保险承保',
            Tip: '',
            Format: '',
            Formula: ''
          },
          {
            CellId: '229795',
            Name: 'debit_amount',
            Col: 3,
            Row: 1,
            DataType: 'Decimal',
            Value: 0.0,
            Tip: '',
            Format: '',
            Formula: ''
          },
          {
            CellId: '229796',
            Name: 'credit_amount',
            Col: 4,
            Row: 1,
            DataType: 'Decimal',
            Value: -8.0,
            Tip: '',
            Format: '',
            Formula: ''
          }
        ],
        [
          {
            CellId: '229797',
            Name: 'shop_no001',
            Col: 0,
            Row: 2,
            DataType: 'string',
            Value: '001',
            Tip: '',
            Format: '',
            Formula: ''
          },

          {
            CellId: '229798',
            Name: 'shop_name',
            Col: 1,
            Row: 2,
            DataType: 'string',
            Value: 'CD|腻娃',
            Tip: '',
            Format: '',
            Formula: ''
          },

          {
            CellId: '229799',
            Name: 'transaction_type',
            Col: 2,
            Row: 2,
            DataType: 'string',
            Value: '交易退款',
            Tip: '',
            Format: '',
            Formula: ''
          },

          {
            CellId: '229800',
            Name: 'debit_amount',
            Col: 3,
            Row: 2,
            DataType: 'Decimal',
            Value: 0.0,
            Tip: '',
            Format: '',
            Formula: ''
          },

          {
            CellId: '229801',
            Name: 'credit_amount',
            Col: 4,
            Row: 2,
            DataType: 'Decimal',
            Value: -4078.61,
            Tip: '',
            Format: '',
            Formula: ''
          }
        ]
        // {
        //   CellId: "229792",
        //   Name: "shop_no001",
        //   Col: 0,
        //   Row: 1,
        //   DataType: "string",
        //   Value: "001",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229797",
        //   Name: "shop_no001",
        //   Col: 0,
        //   Row: 2,
        //   DataType: "string",
        //   Value: "001",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229793",
        //   Name: "shop_name",
        //   Col: 1,
        //   Row: 1,
        //   DataType: "string",
        //   Value: "CD|腻娃",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229798",
        //   Name: "shop_name",
        //   Col: 1,
        //   Row: 2,
        //   DataType: "string",
        //   Value: "CD|腻娃",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229794",
        //   Name: "transaction_type",
        //   Col: 2,
        //   Row: 1,
        //   DataType: "string",
        //   Value: "保险承保",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229799",
        //   Name: "transaction_type",
        //   Col: 2,
        //   Row: 2,
        //   DataType: "string",
        //   Value: "交易退款",
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229795",
        //   Name: "debit_amount",
        //   Col: 3,
        //   Row: 1,
        //   DataType: "Decimal",
        //   Value: 0.0,
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229800",
        //   Name: "debit_amount",
        //   Col: 3,
        //   Row: 2,
        //   DataType: "Decimal",
        //   Value: 0.0,
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229796",
        //   Name: "credit_amount",
        //   Col: 4,
        //   Row: 1,
        //   DataType: "Decimal",
        //   Value: -8.0,
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // },
        // {
        //   CellId: "229801",
        //   Name: "credit_amount",
        //   Col: 4,
        //   Row: 2,
        //   DataType: "Decimal",
        //   Value: -4078.61,
        //   Tip: "",
        //   Format: "",
        //   Formula: ""
        // }
      ],
      dialogTableVisible: false,
      formdata: {},
      recordlist: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
    console.log(this.list)
  },
  methods: {
    // 获取列表
    getList() {
      //   this.listLoading = true;
      //   ConsignmentGoodsList(this.listQuery).then(response => {
      //     this.listLoading = false;
      //     if (response.data.res_status_code == 0) {
      //       this.list = response.data.res_content.data_list;
      //       this.total = response.data.res_content.total_count;
      //     } else {
      //       this.$message({
      //         type: "error",
      //         message: response.data.res_message
      //       });
      //     }
      //   });
    },
    getInfo() {},
    sortChange(data) {
      const { prop, order } = data
      if (order === 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order === 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    sortChange1(data) {
      const { prop, order } = data
      if (order === 'descending') {
        this.listQuery1.direction = 'desc'
      } else if (order === 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getConsignmentGoodsStockRecordList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleOpen(row) {
      this.formdata = row
      this.dialogTableVisible = true
      this.listQuery1.page_size = 20
      this.listQuery1.page_no = 1
      this.getConsignmentGoodsStockRecordList()
    },
    getConsignmentGoodsStockRecordList() {
      var data = this.formdata
      this.listQuery1.supplier_id = this.formdata.supplier_id
      this.listQuery1.goods_no = this.formdata.goods_no
      ConsignmentGoodsStockRecordList(this.listQuery1).then(response => {
        this.listLoading1 = false
        if (response.data.res_status_code == 0) {
          this.recordlist = response.data.res_content.data_list
          this.recordtotal = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleclick(row) {
      console.log(row)
      this.formdata = row
      this.dialogTableVisible = true
    }
  }
}
//{"search":[{"type":"input","placeholder":"SKU编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""}],"add":{"show":false,"link":""},"table":[{"label":"SKU编码","prop":"goods_no","type":"text","content":"goods_no"},{"label":"品牌","type":"text","prop":"brand_name","content":"brand_name"},{"label":"在途库存","prop":"num_on_passage","content":"num_on_passage","type":"text"},{"label":"在库库存","prop":"num_in_warehouse","content":"num_in_warehouse","type":"text"},{"label":"5天日均销量","type":"text","prop":"sales5","content":"sales5"},{"content":"sales30","prop":"sales30","type":"text","label":"30日均销量"}],"name":"purchaseInventory","file":"consignment","pagesize":"20","port":"ConsignmentGoodsList"}
</script>

