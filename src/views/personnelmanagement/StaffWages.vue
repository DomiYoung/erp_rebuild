<template>
  <div class="app-container">
    <div v-if="isupcheck" class="wrapper">
      <div class="filter-container">
        <el-input v-trim v-model="listQuery.staff_no" placeholder="工号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.staff_name" placeholder="员工姓名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-date-picker v-trim v-model="listQuery.datetime_month" type="month" placeholder="选择月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
        <el-select v-trim v-model="listQuery.category" clearable filterable placeholder="类目" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in categoryList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.id" placeholder="ID" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-cascader v-trim v-model="listQuery.last_dept" :props="defaultProps" :options="options" placeholder="部门" class="filter-item" style="width: 500px;" clearable/>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" @click="handleOpen">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />累计收入导入</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" @click="handleOpen1">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />绩效导入</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-s-fold" @click="handleQuitEnjoy">离职人员录入</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-upload2" @click="handleSpecialPay">专项扣除费用导入</el-button>
      </div>
      <div class="claim_company">
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          :show-summary="summary"
          :summary-method="getSummaries"
          :height="height-summaryHeight"
          border
          fit 
stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
          @header-contextmenu="openHeaderMenu"
          @row-contextmenu="openMenu"
          @row-click="openMenu"
          @header-dragend="handleDragent">
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column v-if="item.field_code =='category'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <el-tag v-if="scope.row.category == '1'">前台</el-tag>
                <el-tag v-if="scope.row.category == '2'">中台</el-tag>
                <el-tag v-if="scope.row.category == '3'">后台</el-tag>
                <el-tag v-if="scope.row.category == '4'">高管</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='company_name'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.company_name }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='first_dept'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.first_dept }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='second_dept'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.second_dept }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='third_dept'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.third_dept }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='station'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.station }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='from_date'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='to_date'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='entry_date'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='full_date'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='dimission_date'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='work_year'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.work_year }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='basic_salary'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.basic_salary) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='post_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.post_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='merit_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.merit_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='reward_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.reward_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='full_attendance_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.full_attendance_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='meal_subsidy_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.meal_subsidy_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='job_subsidy_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.job_subsidy_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='rewards_punishment_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.rewards_punishment_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='monthly_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.monthly_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='standard_attendance_days'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.standard_attendance_days }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='ought_attendance_days'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.ought_attendance_days }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='actual_attendance_days'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.actual_attendance_days }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='unpaid_leave'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.unpaid_leave }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='sick_leave'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.sick_leave }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='missing_card_count'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.missing_card_count }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='late_count'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.late_count }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='neglect_days'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.neglect_days }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='overtime_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.overtime_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='back_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.back_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='neglect_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.neglect_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='leave_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.leave_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='ill_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.ill_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='absentee_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.absentee_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='attendance_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.attendance_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='other_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.other_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='payable_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.payable_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='social_security_base'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.social_security_base) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='p_social_old'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.p_social_old) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='p_social_medical'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.p_social_medical) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='p_social_work'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.p_social_work) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='p_social_total'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.p_social_total) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_old'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_old) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_medical'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_medical) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_subsidiary_medical'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_subsidiary_medical) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_work'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_work) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_birth'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_birth) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_hurt'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_hurt) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_social_total'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_social_total) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='housing_fund_base'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.housing_fund_base) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='p_house'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.p_house) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='c_house'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.c_house) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='taxable_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.taxable_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='accumulated_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.accumulated_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='accumulated_basic_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.accumulated_basic_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='accumulated_special_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.accumulated_special_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='accumulated_taxable'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.accumulated_taxable) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='tax_rate'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span v-if="scope.row.tax_rate == 0">{{ scope.row.tax_rate }}</span>
                <span v-else>{{ scope.row.tax_rate*100+'%' }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='tax_threshold'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.tax_threshold) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='tax_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.tax_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='aleardy_tax_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.aleardy_tax_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='total_tax_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.total_tax_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='economic_compensation'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.economic_compensation) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='after_tax_deduct'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.after_tax_deduct) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='actual_wages'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.actual_wages) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='total_cost'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.total_cost) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='create_user_name'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.create_user_name }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='create_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='update_user_name'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.update_user_name }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='update_time'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" :formatter="parseTime" sortable/>
            <el-table-column v-if="item.field_code =='id'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.id }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='staff_no'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.staff_no }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='month'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.month }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='staff_status'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed="left" sortable>
              <template slot-scope="scope">
                <el-tag v-if="scope.row.staff_status=='1'" type="success">正式</el-tag>
                <el-tag v-if="scope.row.staff_status=='2'" type="primary">新进</el-tag>
                <el-tag v-if="scope.row.staff_status=='3'" type="primary">劳务</el-tag>
                <el-tag v-if="scope.row.staff_status=='4'" type="primary">试用</el-tag>
                <el-tag v-if="scope.row.staff_status=='5'" type="success">转正</el-tag>
                <el-tag v-if="scope.row.staff_status=='6'" type="primary">实习</el-tag>
                <el-tag v-if="scope.row.staff_status=='7'" type="info">离职</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-if="item.field_code =='staff_name'" :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" fixed="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.staff_name }}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
      </div>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            v-if="checkPermissionByMeta('editAuthority',this.$route.meta.page_functions)=='9'"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
          >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
          >
            <Log :id="activeTableRow.id" show-type="text" type="StaffWages" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" title="编辑" top="5vh" width="1200px">
        <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="180px">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="基本薪资" prop="basic_salary">
                <el-input v-trim v-model="formdata.basic_salary" placeholder="请输入基本薪资"/>
              </el-form-item>
              <el-form-item label="岗位薪资" prop="post_wages">
                <el-input v-trim v-model="formdata.post_wages" placeholder="请输入岗位薪资"/>
              </el-form-item>
              <el-form-item label="绩效工资" prop="merit_wages">
                <el-input v-trim v-model="formdata.merit_wages" placeholder="请输入绩效工资"/>
              </el-form-item>
              <el-form-item label="奖金" prop="reward_wages">
                <el-input v-trim v-model="formdata.reward_wages" placeholder="请输入奖金"/>
              </el-form-item>
              <el-form-item label="加班费" prop="overtime_wages">
                <el-input v-trim v-model="formdata.overtime_wages" placeholder="请输入加班费"/>
              </el-form-item>
              <el-form-item label="全勤奖金" prop="full_attendance_wages">
                <el-input v-trim v-model="formdata.full_attendance_wages" placeholder="请输入全勤奖金"/>
              </el-form-item>
              <el-form-item label="饭贴" prop="meal_subsidy_wages">
                <el-input v-trim v-model="formdata.meal_subsidy_wages" placeholder="请输入饭贴"/>
              </el-form-item>
              <el-form-item label="岗位津贴" prop="job_subsidy_wages">
                <el-input v-trim v-model="formdata.job_subsidy_wages" placeholder="请输入岗位津贴"/>
              </el-form-item>
              <el-form-item label="奖罚" prop="rewards_punishment_wages">
                <el-input v-trim v-model="formdata.rewards_punishment_wages" placeholder="请输入奖罚"/>
              </el-form-item>
              <el-form-item label="补发工资" prop="back_wages">
                <el-input v-trim v-model="formdata.back_wages" placeholder="请输入补发工资"/>
              </el-form-item>
              <el-form-item label="缺勤扣款" prop="neglect_deduct">
                <el-input v-trim v-model="formdata.neglect_deduct" placeholder="请输入缺勤扣款"/>
              </el-form-item>
              <el-form-item label="事假扣款" prop="leave_deduct">
                <el-input v-trim v-model="formdata.leave_deduct" placeholder="请输入事假扣款"/>
              </el-form-item>
            </el-col>
            <!--新增字段-->
            <el-col :span="12">
              <el-form-item label="病假扣款" prop="ill_deduct">
                <el-input v-trim v-model="formdata.ill_deduct" placeholder="请输入病假扣款"/>
              </el-form-item>
              <el-form-item label="旷工扣款" prop="absentee_deduct">
                <el-input v-trim v-model="formdata.absentee_deduct" placeholder="请输入旷工扣款"/>
              </el-form-item>
              <el-form-item label="其他扣款" prop="other_deduct">
                <el-input v-trim v-model="formdata.other_deduct" placeholder="请输入其他扣款"/>
              </el-form-item>
              <el-form-item label="税后扣款" prop="after_tax_deduct">
                <el-input v-trim v-model="formdata.after_tax_deduct" placeholder="请输入税后扣款"/>
              </el-form-item>
              <el-form-item label="经济补偿金" prop="economic_compensation">
                <el-input v-trim v-model="formdata.economic_compensation" placeholder="请输入经济补偿金"/>
              </el-form-item>
              <el-form-item label="累计基本减除费用" prop="accumulated_basic_deduct">
                <el-input v-trim v-model="formdata.accumulated_basic_deduct" placeholder="请输入累计基本减除费用"/>
              </el-form-item>
              <el-form-item label="累计专项扣除" prop="accumulated_special_deduct">
                <el-input v-trim v-model="formdata.accumulated_special_deduct" placeholder="请输入累计专项扣除"/>
              </el-form-item>
              <el-form-item label="累计预扣预缴应纳税所得额" prop="accumulated_taxable">
                <el-input v-trim v-model="formdata.accumulated_taxable" placeholder="请输入累计预扣预缴应纳税所得额"/>
              </el-form-item>
              <el-form-item label="本期应预扣预缴税额" prop="tax_deduct">
                <el-input v-trim v-model="formdata.tax_deduct" placeholder="请输入本期应预扣预缴税额"/>
              </el-form-item>
              <el-form-item label="已预扣预缴税额" prop="aleardy_tax_deduct">
                <el-input v-trim v-model="formdata.aleardy_tax_deduct" placeholder="请输入已预扣预缴税额"/>
              </el-form-item>
              <el-form-item label="本期最终应预扣预缴税额" prop="total_tax_deduct">
                <el-input v-trim v-model="formdata.total_tax_deduct" placeholder="请输入本期最终应预扣预缴税额"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button :disabled="disableSave" :icon="disableSave ? 'el-icon-loading' : ''" type="primary" @click="submitApply('send')">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="上传">
        <el-form ref="send" :rules="uploadrules" :model="formdata1" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile v-if="dialogUploadVisible" id="logo" :files="file_url" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
          </el-form-item>
          <el-form-item label="月份" prop="datetime_month">
            <el-date-picker v-trim v-model="formdata1.datetime_month" type="month" placeholder="选择月份" value-format="yyyy-MM"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible = false">取消</el-button>
          <el-button :disabled="disableFlag" :icon="disableFlag ? 'el-icon-loading' : ''" type="primary" @click="submitFile()">确认</el-button>
        </div>
      </el-dialog>
      <el-dialog :visible.sync="dialogUploadVisible1" :append-to-body="true" title="上传">
        <el-form ref="send1" :rules="uploadrules1" :model="formdata2" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a :href="exampleFile1" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile v-if="dialogUploadVisible1" id="logo1" :files="file_url1" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile1"/>
          </el-form-item>
          <el-form-item label="月份" prop="datetime_month">
            <el-date-picker v-trim v-model="formdata2.datetime_month" type="month" placeholder="选择月份" value-format="yyyy-MM"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible1 = false">取消</el-button>
          <el-button :disabled="disableFlag1" :icon="disableFlag1 ? 'el-icon-loading' : ''" type="primary" @click="submitFile1()">确认</el-button>
        </div>
      </el-dialog>
      <!-- 离职人员录入 -->
      <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleQuit" :append-to-body="true" title="离职人员信息录入" top="5vh" width="700px">
        <el-form ref="sendquit" :rules="ruleQuit" :model="formdataQuit" label-position="right" label-width="120px">
          <el-form-item label="员工工号" prop="staff_no">
            <el-input v-trim v-model="formdataQuit.staff_no" placeholder="请输入员工工号" style="width:85%;" @blur="handleRequestManInfo"/>
          </el-form-item>
          <el-form-item label="姓名" prop="staff_name">
            <el-input v-trim v-model="formdataQuit.staff_name" placeholder="请输入员工姓名" style="width:85%;" disabled/>
          </el-form-item>
          <el-form-item label="状态" prop="staff_status_name">
            <el-input v-trim v-model="formdataQuit.staff_status_name" placeholder="请输入员工状态" style="width:85%;" disabled/>
          </el-form-item>
          <el-form-item label="月份" prop="month">
            <el-date-picker v-trim v-model="formdataQuit.month" type="month" placeholder="选择月份" value-format="yyyy-MM" style="width:85%;"/>
          </el-form-item>
          <el-form-item label="补发工资" prop="back_wages">
            <el-input v-trim v-model="formdataQuit.back_wages" placeholder="请输入补发工资" style="width:85%;"/>
          </el-form-item>
          <el-form-item label="经济补偿金" prop="economic_compensation">
            <el-input v-trim v-model="formdataQuit.economic_compensation" placeholder="请输入经济补偿金" style="width:85%;"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisibleQuit = false">取消</el-button>
          <el-button :disabled="disableSave1" :icon="disableSave1 ? 'el-icon-loading' : ''" type="primary" @click="submitFile2()">确认</el-button>
        </div>
      </el-dialog>
      <!-- 专项扣除费用导入 -->
      <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleSpecial" :append-to-body="true" title="专项扣除费用导入" top="5vh" width="700px">
        <el-form ref="send2" :rules="uploadrulesSpe" :model="formdataSpe" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a :href="exampleFile2" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile v-if="dialogFormVisibleSpecial" id="logo1" :files="file_urlSpe" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFileSpe"/>
          </el-form-item>
          <el-form-item label="月份" prop="datetime_month">
            <el-date-picker v-trim v-model="formdataSpe.datetime_month" type="month" placeholder="选择月份" value-format="yyyy-MM"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogFormVisibleSpecial = false">取消</el-button>
          <el-button :disabled="disableFlag2" :icon="disableFlag2 ? 'el-icon-loading' : ''" type="primary" @click="submitFileSpe()">确认</el-button>
        </div>
      </el-dialog>
    </div>
    <VerifyPassword v-trim ref="VerifyPassword" v-model="isupcheck" @password="handlePassword"/>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
  </div>
</template>

<script>
import {
  GetStaffWagesByCondition,
  EditStaffWages,
  ExportStaffWages,
  ImportStaffAccumulatedData,
  GetRegisterOrgTree, // 部门
  ImportStaffTotalIncome,
  GetSatffInfoByStaffNO, // 离职根据员工编号请求员工姓名
  AddWages4ResignedStaff, // 离职人员信息保存,
  ImportStaffSpecialDeductionExpense
} from '@/api/personnelmanagement'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Log from './components/Log'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import VerifyPassword from './components/VerifyPassword'
import md5 from '@/utils/md5' // md5进行加密
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import HeaderContextmenu from '@/components/HeaderContextmenu'
export default {
  name: 'StaffWages',
  components: { Pagination, Log, Contextmenu, UploadFile, VerifyPassword, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      categoryList: [],
      exampleFile: process.env.BASE_Download_API + 'Templates/已预扣预缴税额.xlsx',
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        last_dept: []
      }, // 搜索条件
      list: [],
      sum_data: [], // 总计
      dialogFormVisible: false, // 模态框
      formdata: {},
      dialogUploadVisible: false,
      file_url: '',
      file_url1: '',
      formdata1: {},
      isupcheck: false,
      summary: false,
      summaryHeight: 0,
      options: [], // 各级部门
      defaultProps: {
        value: 'id',
        label: 'name',
        children: 'children',
        checkStrictly: true
      }, // 默认对应的键值
      secret_key: '', // MD5
      dialogUploadVisible1: false,
      exampleFile1: process.env.BASE_Download_API + 'Templates/绩效奖金.xlsx',
      formdata2: {},
      disableFlag: false,
      disableFlag1: false,
      disableSave: false,
      disableSave1: false, // 离职人员录入确定
      dialogFormVisibleQuit: false, // 离职人员录入
      formdataQuit: {
        staff_no: '', // 员工工号
        month: '', // 月份
        staff_name: '', // 员工姓名
        staff_status: '', // 员工状态code
        staff_status_name: '', // 员工状态名称
        back_wages: '', // 补发工资
        economic_compensation: '' // 经济补偿金
      },
      ruleQuit: {
        staff_no: [{ required: true, message: '请输入员工工号', trigger: 'blur' }],
        month: [{ required: true, message: '请选择月份', trigger: 'change' }],
        back_wages: [{ required: true, message: '请输入补发工资', trigger: 'blur' }],
        economic_compensation: [{ required: true, message: '请输入经济补偿金', trigger: 'blur' }]
      },
      dialogFormVisibleSpecial: false,
      exampleFile2: process.env.BASE_Download_API + 'Templates/专项扣除费用导入模板.xlsx',
      file_urlSpe: '',
      formdataSpe: {
        datetime_month: ''
      },
      disableFlag2: false,
      field_conf: {}
    }
  },
  computed: {
    rules: function() {
      const rules = {}
      return rules
    },
    uploadrules: function() {
      const rules = {
        datetime_month: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择月份'
          }
        ]
      }
      return rules
    },
    uploadrules1: function() {
      const rules = {
        datetime_month: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择月份'
          }
        ]
      }
      return rules
    },
    uploadrulesSpe: function() {
      const rules = {
        datetime_month: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择月份'
          }
        ]
      }
      return rules
    }
  },
  watch: {
    isupcheck(val) {
      if (val) {
        this.getList()
        this.$nextTick(() => {
          this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
            this.$refs.menu.closeMenu()
          })
        })
      }
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    md5, // md5加密
    // 获取密码
    handlePassword(password) {
      this.secret_key = this.md5(password)
    },
    amountFormat,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    //! 离职人员录入
    handleQuitEnjoy() {
      this.dialogFormVisibleQuit = true
      this.$nextTick(() => {
        this.$refs['sendquit'].resetFields()
      })
    },
    //! 离职人员录入确定
    submitFile2() {
      this.$refs['sendquit'].validate((valid) => {
        if (valid) {
          if (this.formdataQuit.staff_status != 7) {
            return this.$message({
              type: 'error',
              message: '该人员为非离职人员，不可进行操作'
            })
          }
          this.disableSave1 = true
          AddWages4ResignedStaff({
            ...this.formdataQuit,
            secret_key: this.secret_key
          }).then(res => {
            this.disableSave1 = false
            if (res.data.res_status_code == 0) {
              this.dialogFormVisibleQuit = false
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.getList()
            } else if (res.data.res_status_code == 50023) {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 0,
                showClose: true
              })
              location.reload()// 重新加载当前页面
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 0,
                showClose: true
              })
            }
          })
        } else {
          return false
        }
      })
    },
    //! 离职员工工号请求信息
    handleRequestManInfo() {
      if (this.formdataQuit.staff_no) {
        GetSatffInfoByStaffNO({
          staff_no: this.formdataQuit.staff_no,
          secret_key: this.secret_key
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            this.formdataQuit.staff_name = data.staff_name
            this.formdataQuit.staff_status = data.staff_status
            this.formdataQuit.staff_status_name = data.staff_status_name
          } else if (res.data.res_status_code == 50023) {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 0,
              showClose: true
            })
            location.reload()// 重新加载当前页面
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 0,
              showClose: true
            })
          }
        })
      }
    },
    // 专项扣除费用导入
    handleSpecialPay() {
      this.dialogFormVisibleSpecial = true
      this.$nextTick(() => {
        this.file_urlSpe = ''
        this.$refs['send2'].resetFields()
      })
    },
    // 处理数据
    tranKlTree(arr) {
      if (!arr || !arr.length) return
      return arr.map(item => ({
        id: item.id,
        name: item.name,
        children: this.tranKlTree(item.children)
      }))
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'category' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.categoryList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取各级部门
      GetRegisterOrgTree({ user_info_required: 0, show_header: 0 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.options = JSON.parse(response.data.res_content)
          this.options = this.tranKlTree(this.options)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.staff_status) {
        listQuery.staff_status = listQuery.staff_status.join(',')
      }
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length - 1]
      } else {
        listQuery.last_dept = ''
      }
      GetStaffWagesByCondition({
        ...listQuery,
        secret_key: this.secret_key
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.sum_data = res.data.res_content.sum_data
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()// 重新加载当前页面
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property == 'entry_date') { return parseTime(row.entry_date, '{y}-{m}-{d}') }
      if (column.property == 'full_date') { return parseTime(row.full_date, '{y}-{m}-{d}') }
      if (column.property == 'dimission_date') { return parseTime(row.dimission_date, '{y}-{m}-{d}') }
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
      if (column.property == 'from_date') {
        if (row.from_date != '0001-01-01T00:00:00') {
          return parseTime(row.from_date, '{y}-{m}-{d}')
        }
      }
      if (column.property == 'to_date') {
        if (row.to_date != '0001-01-01T00:00:00') {
          return parseTime(row.to_date, '{y}-{m}-{d}')
        }
      }
    },
    // 点击编辑按钮
    handleEdit(row) {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.formdata = Object.assign({}, row)
      })
    },
    // 编辑保存
    submitApply() {
      this.disableSave = true
      console.log(this.formdata)
      EditStaffWages({
        ...this.formdata,
        secret_key: this.secret_key
      }).then(res => {
        this.disableSave = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.getList()
          this.dialogFormVisible = false
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()// 重新加载当前页面
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    // 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.last_dept.length > 0) {
        listQuery.last_dept = listQuery.last_dept[listQuery.last_dept.length - 1]
      } else {
        listQuery.last_dept = ''
      }
      listQuery.export_excel = 1
      ExportStaffWages({
        ...listQuery,
        secret_key: this.secret_key
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else if (res.data.res_status_code == 50023) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
          location.reload()// 重新加载当前页面
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    // 导入时清空弹框内数据
    handleOpen() {
      this.dialogUploadVisible = true
      this.$set(this, 'file_url', '')
      this.$set(this.formdata1, 'datetime_month', '')
      this.disableFlag = false
    },
    handleOpen1() {
      this.dialogUploadVisible1 = true
      this.$set(this, 'file_url', '')
      this.$set(this.formdata1, 'datetime_month', '')
      this.disableFlag = false
    },
    changeFile(i) {
      this.file_url = i
    },
    changeFile1(i) {
      this.file_url1 = i
    },
    changeFileSpe(i) {
      this.file_urlSpe = i
    },
    submitFile() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.disableFlag = true
          ImportStaffAccumulatedData({
            filePath: this.file_url,
            datetime_month: this.formdata1.datetime_month,
            secret_key: this.secret_key
          }).then(response => {
            this.disableFlag = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.getList()
              this.dialogUploadVisible = false
            } else if (response.data.res_status_code == 50023) {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
              location.reload()// 重新加载当前页面
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
            }
          })
        }
      })
    },
    submitFile1() {
      this.$refs['send1'].validate(valid => {
        if (valid) {
          this.disableFlag1 = true
          ImportStaffTotalIncome({
            filePath: this.file_url1,
            datetime_month: this.formdata2.datetime_month,
            secret_key: this.secret_key
          }).then(response => {
            this.disableFlag1 = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogUploadVisible1 = false
              this.getList()
            } else if (response.data.res_status_code == 50023) {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
              location.reload()// 重新加载当前页面
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
            }
          })
        }
      })
    },
    submitFileSpe() {
      this.$refs['send2'].validate(valid => {
        if (valid) {
          this.disableFlag2 = true
          ImportStaffSpecialDeductionExpense({
            filePath: this.file_urlSpe,
            datetime_month: this.formdataSpe.datetime_month,
            secret_key: this.secret_key
          }).then(response => {
            this.disableFlag2 = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogFormVisibleSpecial = false
              this.getList()
            } else if (response.data.res_status_code == 50023) {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
              location.reload()// 重新加载当前页面
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: 0,
                showClose: true
              })
            }
          })
        }
      })
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'accumulated_basic_deduct') {
          sums[index] = amountFormat(
            this.sum_data.sum_accumulated_basic_deduct
          )
        } else if (column.property == 'accumulated_special_deduct') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_accumulated_special_deduct
          )
        } else if (column.property == 'accumulated_taxable') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_accumulated_taxable
          )
        } else if (column.property == 'accumulated_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_accumulated_wages)
        } else if (column.property == 'actual_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_actual_wages)
        } else if (column.property == 'aleardy_tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_aleardy_tax_deduct)
        } else if (column.property == 'basic_salary') {
          sums[index] = this.amountFormat(this.sum_data.sum_basic_salary)
        } else if (column.property == 'c_house') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_house)
        } else if (column.property == 'c_social_birth') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_birth)
        } else if (column.property == 'c_social_hurt') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_hurt)
        } else if (column.property == 'c_social_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_medical)
        } else if (column.property == 'c_social_old') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_old)
        } else if (column.property == 'c_social_total') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_total)
        } else if (column.property == 'c_social_work') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_work)
        } else if (column.property == 'housing_fund_base') {
          sums[index] = this.amountFormat(this.sum_data.sum_housing_fund_base)
        } else if (column.property == 'merit_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_merit_wages)
        } else if (column.property == 'monthly_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_monthly_wages)
        } else if (column.property == 'p_house') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_house)
        } else if (column.property == 'p_social_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_medical)
        } else if (column.property == 'p_social_old') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_old)
        } else if (column.property == 'p_social_total') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_total)
        } else if (column.property == 'p_social_work') {
          sums[index] = this.amountFormat(this.sum_data.sum_p_social_work)
        } else if (column.property == 'payable_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_payable_wages)
        } else if (column.property == 'post_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_post_wages)
        } else if (column.property == 'social_security_base') {
          sums[index] = this.amountFormat(
            this.sum_data.sum_social_security_base
          )
        } else if (column.property == 'special_deductions') {
          sums[index] = this.amountFormat(this.sum_data.sum_special_deductions)
        } else if (column.property == 'tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_tax_deduct)
        } else if (column.property == 'taxable_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_taxable_wages)
        } else if (column.property == 'total_cost') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_cost)
        } else if (column.property == 'total_tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_total_tax_deduct)
        } else if (column.property == 'monthly_wages') {
          sums[index] = this.amountFormat(this.sum_data.sum_monthly_wages)
        } else if (column.property == 'economic_compensation') {
          sums[index] = this.amountFormat(this.sum_data.sum_economic_compensation)
        } else if (column.property == 'after_tax_deduct') {
          sums[index] = this.amountFormat(this.sum_data.sum_after_tax_deduct)
        } else if (column.property == 'c_social_subsidiary_medical') {
          sums[index] = this.amountFormat(this.sum_data.sum_c_social_subsidiary_medical)
        }
      })
      return sums
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-table__footer-wrapper {
  font-weight: bold;
}
/deep/.el-table__footer-wrapper .cell {
  font-size: 14px;
}
.claim_company .el-table__body-wrapper {
  z-index: 3;
}
</style>