<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    title="查看转交记录"
    top="5vh"
    width="70%"
  >
    <div>
      <div class="filter-container chooseMain">
        <el-input
          v-model="listQuery.document_name"
          placeholder="单据名称"
          clearable
          disabled
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-model="listQuery.order_no"
          placeholder="业务单据编号"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-model="listQuery.before_handover_user_name"
          placeholder="转交前用户"
          clearable
          filterable
          disabled
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-model="listQuery.after_handover_user_name"
          placeholder="转交后用户"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-input
          v-model="listQuery.create_user_name"
          placeholder="操作人"
          clearable
          filterable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter"
        />
        <el-date-picker
          v-model="listQuery.create_time_start"
          value-format="yyyy-MM-dd"
          type="date"
          class="filter-item wth_150"
          :picker-options="pickerOptionsStart"
          placeholder="操作时间起"
        />
        <el-date-picker
          v-model="listQuery.create_time_end"
          value-format="yyyy-MM-dd"
          type="date"
          class="filter-item wth_150"
          :picker-options="pickerOptionsEnd"
          placeholder="操作时间止"
        />
        <el-button
          icon="el-icon-search"
          class="filter-item"
          type="primary"
          @click="handleFilter"
        />
      </div>
      <CommonTable
        ref="table"
        :height="500"
        :list="list"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        @refresh="getList"
      />
    </div>
  </el-dialog>
</template>

<script>
import CommonTable from "@/components/CommonTable";
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: "TransferRecords",
  components: {
    CommonTable
  },
  mixins: [commonMixin],
  data() {
    return {
      dialogTableVisible: false,
      listLoading:false,
      list:[],
      field_conf:{},
      total:0,
      row:{},
      listQuery: {
        page_no: 1,
        page_size: 50,
        document_name: null,
        order_no: "",
        before_handover_user_name: "",
        after_handover_user_name:'',
        create_user_name:'',
        create_time_start:'',
        create_time_end:''
      },
      pickerOptionsStart: {
        disabledDate: (time) => {
          let endDateVal = this.listQuery.create_time_end;
          if (endDateVal) {
            return (
              time.getTime() > new Date(endDateVal).getTime()
            );
          }
        },
      },
      pickerOptionsEnd: {
        disabledDate: (time) => {
          let startDateVal = this.listQuery.create_time_start;
          if (startDateVal) {
            let startDate = new Date(startDateVal);
            startDate.setHours(0, 0, 0, 0);
            return time.getTime() < startDate.getTime();
          }
        },
      }
    };
  },
  methods: {
    openHandle(row) {
      this.dialogTableVisible = true;
      this.row = row
      this.listQuery.before_handover_user_name = this.row.user_name
      this.listQuery.document_name = this.row.name
      this.getList()
    },
    handleFilter(){
      this.page_no = 1
      this.getList()
    },
    async getList(){
      this.listLoading = true
      this.listQuery.user_id = this.user_id
      const { page_size, page_no } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        module: 'celeb',
        docModel: 'DocumentHandoverModule',
        queryName: 'celeb_document_handover_record_tbl',
        Query: {
          ...this.listQuery
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res) {
        const {data_list,field_conf,total_count} = res
        this.list = data_list
        this.field_conf =field_conf
        this.total = total_count
        this.listLoading = false
      }
    }
  },
};
</script>