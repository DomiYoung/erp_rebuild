<template>
  <!-- 自定义配置页面 -->
  <div class="app-container">
    <div class="filter-container">
      <el-input
        v-trim
        v-model="listQuery.search_name"
        placeholder="查询名称"
        clearable
        filterable
        style="width: 160px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.search_param_name"
        placeholder="查询参数"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim
        v-model="listQuery.operation_type"
        placeholder="操作类型"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.operation_type"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.execute_type"
        placeholder="执行类型"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in baseInfo.execute_type"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.stop_status"
        placeholder="状态"
        clearable
        filterable
        style="width: 80px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in stop_status"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.sql_info"
        placeholder="数据库语句"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.create_user_name"
        placeholder="创建人"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.memo"
        placeholder="备注"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />

      <el-button
        v-waves
        :loading="listLoading"
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button
      >
      <div style="float:right">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          icon="el-icon-plus"
          @click="handleAdd"
        >新增</el-button
        >
        <el-button
          v-waves
          :disabled="multipleSelection.length < 1"
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          @click="handleWarn"
        >设置预警通知</el-button
        >
        <el-button
          v-waves
          :disabled="multipleSelection.length < 1"
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          @click="triggerWarning(1)"
        >批量触发</el-button
        >
      </div>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      row-key="id"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @selectChange="selectChange"
    >
      <template slot="stop_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[2]">{{
          changeType(slotProps.row)[0]
        }}</tag>
      </template>
    </CommonTable>

    <!-- 右键 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="!disabled"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleDisabled(activeTableRow)"
        >
          <span>停用</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="disabled"
          size="mini"
          icon="el-icon-video-pause"
          @click.native="handleDisabled(activeTableRow)"
        >
          <span>启用</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-warning-outline"
          @click.native="triggerWarning(0)"
        >
          <span>触发预警</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log :id="activeTableRow.id" :is-custom="true" :custom-data="customData" :is-low-code-type="true" title="操作日志" api-log-type="BusinessLog" show-type="text" type="erpa_search_tools_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 新增/编辑 -->
    <el-dialog
      :title="type == 'create' ? '新增' : '编辑'"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="80%"
      top="1vh"
      class="is-create"
      @open="open"
    >
      <el-form
        ref="ruleForm"
        :model="formdata"
        :rules="rules"
        label-position="right"
        label-width="110px"
        size="medium"
        width="100%"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="查询名称" prop="search_param_name">
              <el-select
                :remote-method="getSearchList"
                v-model="formdata.search_param_name"
                remote
                placeholder="请选择查询名称"
                filterable
                clearable
              >
                <el-option
                  v-for="item in searchList"
                  :key="item.search_name"
                  :label="item.search_name"
                  :value="item.search_param_name"
                />
              </el-select>
              <el-button
                icon="el-icon-plus"
                circle
                size="mini"
                @click="handleOpen"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="执行类型" prop="execute_type">
              <el-select
                v-model="formdata.execute_type"
                placeholder="请选择执行类型"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.execute_type"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
              <el-checkbox v-model="formdata.is_default_load" :true-label="1" :false-label="0">默认加载</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="操作内容" prop="sql_info">
              <el-input
                v-trim
                :autosize="{ minRows: 2, maxRows: 4 }"
                v-model="formdata.sql_info"
                type="textarea"
                placeholder="请输入内容"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col v-if="type == 'edit'" :span="24">
            <el-form-item label="合计字段" prop="specific_field">
              <el-select
                v-trim
                v-model="formdata.specific_field"
                placeholder="请选择合计字段"
                filterable
                clearable
                multiple
              >
                <el-option
                  v-for="item in paramList"
                  :key="item"
                  :label="item"
                  :value="item"
                />
              </el-select>
              <el-checkbox v-trim v-model="formdata.is_after_end_sum" :true-label="1" :false-label="0">是否后端合计</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="limit" prop="query_limit">
              <el-input-number
                v-trim
                :min="0"
                :controls	="false"
                :precision="0"
                v-model="formdata.query_limit"
                placeholder="请输入limit"
                clearable
                style="width:40%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="memo">
              <el-input
                v-trim
                v-model="formdata.memo"
                autosize
                type="textarea"
                style="width:40%"
                placeholder="请输入备注"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="tips" prop="tips">
              <el-input
                v-trim
                v-model="formdata.tips"
                autosize
                type="textarea"
                style="width:40%"
                placeholder="请输入tips"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 新增参数 初始化 -->
        <el-row style="margin-bottom:10px" class="mb10">
          <div>
            <el-button
              v-waves
              style="float:left"
              type="primary"
              size="small"
              round
              @click="addData(0)"
            >+ 新增参数</el-button
            >
            <el-button
              v-waves
              size="small"
              round
              style="float:right"
              @click="initData"
            >初始化</el-button
            >
          </div>
        </el-row>
        <!-- 参数列表 -->
        <el-row>
          <el-col>
            <el-form ref="form" :model="formdata" style="width:100%">
              <el-table
                v-loading="dataLoading"
                ref="sourceTable"
                key="1"
                :data="formdata.param_list || []"
                :cell-class-name="cellName"
                :row-key="getRowKey"
                class="droptable"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
              >
                <el-table-column
                  prop="drag"
                  align="center"
                  label="拖拽"
                  width="40"
                >
                  <template slot-scope="scope">
                    <i
                      class="el-icon-rank ico pointer"
                      style="color:#aaaaaa"
                    ></i>
                  </template>
                </el-table-column>
                <el-table-column
                  label="操作"
                  prop="field_code"
                  align="center"
                  width="50px"
                >
                  <template slot-scope="scope">
                    <i
                      class="el-icon-delete ico pointer"
                      style="color:#b74747"
                      @click="delData(scope.$index, 0)"
                    ></i>
                  </template>
                </el-table-column>
                <!-- 参数名称 -->
                <el-table-column label="参数名称">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`param_list[${scope.$index}].param_desc`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-input
                        v-trim
                        v-model="scope.row.param_desc"
                        clearable
                        size="mini"
                        placeholder="参数名称"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 参数键值 -->
                <el-table-column label="参数键值">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`param_list[${scope.$index}].param_field_name`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-input
                        v-trim
                        v-model="scope.row.param_field_name"
                        clearable
                        size="mini"
                        placeholder="参数键值"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 类型 -->
                <el-table-column label="类型">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`param_list[${scope.$index}].param_type`"
                      :rules="[
                        { required: true, message: '', trigger: 'change' }
                      ]"
                    >
                      <el-select
                        v-trim
                        v-model="scope.row.param_type"
                        size="mini"
                        placeholder="类型"
                        @change="handleParamTypeChange($event,scope.row)"
                      >
                        <el-option
                          v-for="item in baseInfo.param_field_type"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 数据源 -->
                <el-table-column label="数据源">
                  <template slot-scope="scope">
                    <el-form-item>
                      <el-button
                        v-trim
                        v-if="scope.row.param_type == 'select'||scope.row.param_type == 'select_multiple'"
                        v-model="scope.row.data_name"
                        size="mini"
                        style="width:100%"
                        class="text-ellipsis"
                        @click="openDataSource($event, scope.row, scope.$index)"
                      >{{
                        !scope.row.data_name
                          ? "选择数据源"
                          : scope.row.data_name
                      }}</el-button
                      >
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 是否必填 -->
                <el-table-column label="是否必填" width="80" align="center">
                  <template slot-scope="scope">
                    <el-form-item>
                      <el-checkbox
                        v-trim
                        v-model="scope.row.is_required"
                        :true-label="1"
                        :false-label="0"
                        size="mini"
                        style="width:100"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 默认值 -->
                <el-table-column label="默认值">
                  <template slot-scope="scope">
                    <el-input
                      v-trim
                      v-if="scope.row.param_type == 'day'||scope.row.param_type == 'year'||scope.row.param_type == 'month'||scope.row.param_type == 'week'"
                      v-model="scope.row.param_default_value"
                      placeholder="默认值"
                      type="number"
                      class="w100">
                      <template slot="append">
                        <span v-if="scope.row.param_type == 'year'">年</span>
                        <span v-if="scope.row.param_type == 'month'">月</span>
                        <span v-if="scope.row.param_type == 'week'">周</span>
                        <span v-if="scope.row.param_type == 'day'">日</span>
                      </template>
                    </el-input>
                    <el-checkbox
                      v-trim
                      v-else-if="scope.row.param_type == 'checkbox'"
                      v-model="scope.row.param_default_value"
                      true-label="1"
                      false-label="0"
                    >是否选中</el-checkbox
                    >
                    <el-input
                      v-trim
                      v-else
                      v-model="scope.row.param_default_value"
                      placeholder="默认值"
                      clearable
                      size="mini"
                    />
                  </template>
                </el-table-column>
              </el-table>
            </el-form>
          </el-col>
        </el-row>
        <el-form-item label="附加功能" style="margin-bottom:0">
          <el-checkbox
            v-trim
            v-model="formdata.export_flag"
            :true-label="1"
            :false-label="0"
          >导出</el-checkbox
          >
          <el-checkbox
            v-trim
            v-model="formdata.warning_flag"
            :true-label="1"
            :false-label="0"
          >预警</el-checkbox
          >
          <el-checkbox
            v-trim
            v-if="type != 'create'"
            v-model="formdata.viewchart_flag"
            :true-label="1"
            :false-label="0"
          >可视化</el-checkbox
          >
          <el-checkbox
            v-trim
            v-model="formdata.is_export_task"
            :true-label="1"
            :false-label="0"
          >异步导出</el-checkbox
          >
        </el-form-item>
        <el-form-item
          v-if="formdata.warning_flag == 1"
          label="无数据是否预警"
          label-width="200"
          style="margin-bottom:10px"
        >
          <el-checkbox
            v-trim
            v-model="formdata.is_executewithnodata"
            :true-label="1"
            :false-label="0"
          >是</el-checkbox
          >
        </el-form-item>
        <!-- 预警 -->
        <el-row class="mb10">
          <el-col>
            <el-button
              v-waves
              v-if="formdata.warning_flag == 1"
              style="float:left"
              type="primary"
              size="small"
              round
              @click="addData(1)"
            >+ 新增预警</el-button
            >
            <el-button
              v-waves
              v-if="formdata.warning_flag == 1"
              :loading="trySendMessageLoading"
              style="float:left"
              type="primary"
              size="small"
              round
              icon="el-icon-bell"
              @click="trySendMessage"
            >试发送</el-button
            >
          </el-col>
        </el-row>
        <!-- 预警参数列表 -->
        <el-row class="mb10">
          <el-col v-if="formdata.warning_flag == 1">
            <el-form ref="warnForm" :model="formdata" style="width:100%">
              <el-table
                v-loading="dataLoading"
                ref="sourceTable"
                key="2"
                :data="formdata.warningPageClass || []"
                :row-key="getRowKey"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
              >
                <el-table-column
                  label="操作"
                  prop="field_code"
                  align="center"
                  width="50px"
                >
                  <template slot-scope="scope">
                    <i
                      class="el-icon-delete ico pointer"
                      style="color:#b74747"
                      @click="delData(scope.$index, 1)"
                    ></i>
                  </template>
                </el-table-column>
                <!-- 预警责任人 -->
                <el-table-column label="预警责任人">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="
                        `warningPageClass[${scope.$index}].warning_user_list`
                      "
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-select
                        v-trim
                        v-model="scope.row.warning_user_ids"
                        placeholder="预警责任人"
                        filterable
                        multiple
                        clearable
                        class="w100"
                        @change="handleWarnUserChange(1)"
                      >
                        <el-option
                          v-for="item in warning_user_list"
                          :key="item.id"
                          :label="item.user_name"
                          :value="item.id"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 预警抄送人 -->
                <el-table-column label="预警抄送人">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="
                        `warningPageClass[${scope.$index}].warning_user_cc_list`
                      "
                    >
                      <el-select
                        v-trim
                        v-model="scope.row.warning_user_cc_ids"
                        placeholder="预警抄送人"
                        filterable
                        multiple
                        clearable
                        class="w100"
                        @change="handleWarnUserChange(2)"
                      >
                        <el-option
                          v-for="item in warning_user_list"
                          :key="item.id"
                          :label="item.user_name"
                          :value="item.id"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 预警方式 -->
                <el-table-column label="预警方式" width="120">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="
                        `warningPageClass[${scope.$index}].warning_contact`
                      "
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-select
                        v-trim
                        v-model="scope.row.warning_contact"
                        placeholder="预警方式"
                        filterable
                        clearable
                        class="w100"
                      >
                        <el-option
                          v-for="item in baseInfo.warning_page_contact"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 发送附件 -->
                <el-table-column label="发送附件" width="80" align="center">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="
                        `warningPageClass[${scope.$index}].is_excel`
                      "
                    >
                      <el-checkbox v-trim v-model="scope.row.is_excel" :true-label="1" :false-label="0"/>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 频次 -->
                <el-table-column label="检查频次" width="100">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`warningPageClass[${scope.$index}].execute_num`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-input-number
                        v-trim
                        :min="0"
                        :controls	="false"
                        :precision="0"
                        v-model="scope.row.execute_num"
                        placeholder="检查频次"
                        clearable
                        class="w100"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 频次单位 -->
                <el-table-column label="频次单位" width="120">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`warningPageClass[${scope.$index}].execute_unit`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-select
                        v-trim
                        v-model="scope.row.execute_unit"
                        placeholder="频次单位"
                        filterable
                        clearable
                        class="w100"
                        @change="handleChange(scope.row)"
                      >
                        <el-option
                          v-for="item in baseInfo.date_text_default_value_new"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 检查时间 -->
                <el-table-column label="检查时间">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`warningPageClass[${scope.$index}].execute_time`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change'
                        }
                      ]"
                    >
                      <el-time-picker
                        v-trim

                        v-if="
                          scope.row.execute_unit == 'hour' ||
                            scope.row.execute_unit == 'day'
                        "
                        v-model="scope.row.execute_time"
                        :picker-options="{
                          selectableRange: '00:00:00 - 23:59:59'
                        }"
                        class="w100"
                        format="HH:mm:ss"
                        value-format="HH:mm:ss"
                        placeholder="检查时间"
                        clearable
                      />
                      <el-date-picker
                        v-trim

                        v-if="
                          scope.row.execute_unit &&
                            scope.row.execute_unit != 'hour' &&
                            scope.row.execute_unit != 'day'
                        "
                        v-model="scope.row.execute_time"
                        class="w100"
                        type="datetime"
                        format="yyyy-MM-dd HH:mm:ss"
                        value-format="yyyy-MM-dd HH:mm:ss"
                        placeholder="检查时间"
                        clearable
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <!-- 下次检查时间 -->
                <el-table-column label="下次检查时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.next_execute_time && parseTime(scope.row.next_execute_time) }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-form>
          </el-col>
        </el-row>
        <!-- 图表 -->
        <el-row class="mb10">
          <el-col>
            <el-button
              v-waves
              v-if="formdata.viewchart_flag == 1 && type != 'create'"
              style="float:left"
              type="primary"
              size="small"
              round
              @click="addData(2)"
            >+ 新增图表</el-button
            >
          </el-col>
        </el-row>
        <!-- 图表参数列表 -->
        <el-row>
          <el-col v-show="formdata.viewchart_flag == 1">
            <el-form ref="chartForm" :model="formdata" style="width:100%">
              <el-table
                v-loading="dataLoading"
                ref="chartTable"
                key="3"
                :data="formdata.viewchart_list || []"
                :cell-class-name="cellName"
                :row-key="getRowKey"
                class="droptable"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
              >
                <el-table-column
                  prop="drag"
                  align="center"
                  label="拖拽"
                  width="40"
                >
                  <template slot-scope="scope">
                    <i
                      class="el-icon-rank ico pointer"
                      style="color:#aaaaaa"
                    ></i>
                  </template>
                </el-table-column>
                <el-table-column
                  label="操作"
                  prop="field_code"
                  align="center"
                  width="50px"
                >
                  <template slot-scope="scope">
                    <!-- 编辑图表 -->
                    <i
                      class="el-icon-edit ico pointer"
                      @click="handleEditChart(scope.row, scope.$index)"
                    ></i>
                    <!-- 删除图表 -->
                    <i
                      class="el-icon-delete ico pointer"
                      style="color:#b74747"
                      @click="delData(scope.$index, 2)"
                    ></i>
                  </template>
                </el-table-column>
                <!-- 设为主图 -->
                <el-table-column
                  label="主图"
                  align="center"
                  width="50px"
                >
                  <template slot-scope="scope">
                    <el-checkbox v-model="scope.row.main_view" :true-label="1" :false-label="0" class="hiddle-checkbox-input" >
                      <i
                        v-if="!scope.row.main_view"
                        class="el-icon-star-off ico"
                      ></i>
                      <i
                        v-else
                        class="el-icon-star-on ico"
                      ></i>
                    </el-checkbox>
                  </template>
                </el-table-column>
                <!-- 图表类型 -->
                <el-table-column label="图表类型" width="200px">
                  <template slot-scope="scope">
                    <span>
                      {{ formdata.viewchart_list[scope.$index].chart_type ==
                      'line_chart' ? '折线图':formdata.viewchart_list[scope.$index].chart_type ==
                      'bar_chart'?'柱状图': formdata.viewchart_list[scope.$index].chart_type ==
                      'pie_chart'?'饼图':'多Y轴' }}
                    </span>
                  </template>
                </el-table-column>
                <!-- 图表名称 -->
                <el-table-column label="图表名称">
                  <template slot-scope="scope">
                    <span>
                      {{ formdata.viewchart_list[scope.$index].chart_name }}
                    </span>
                  </template>
                </el-table-column>
              </el-table>
            </el-form>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button v-waves @click="dialogVisible = false">取 消</el-button>
        <el-button
          v-waves
          :loading="loading"
          type="primary"
          @click="handleSave(false)"
        >保 存</el-button
        >
        <el-button
          v-waves
          :loading="loading2"
          type="primary"
          @click="handleSave(true)"
        >保存并立即触发</el-button
        >
      </span>
    </el-dialog>

    <!-- 数据源弹窗 -->
    <DataSourceConfiguration
      ref="DataSourceConfiguration"
      @getDataSource="getDataSource"
    />

    <!-- 批量设置预警信息 -->
    <el-dialog
      :title="'批量设置预警通知(已选' + multipleSelection.length + '条)'"
      :visible.sync="dialogVisible1"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="30%"
      top="15vh"
    >
      <el-form :model="formdata1" width="100%">
        <el-row>
          <WarningContent
            ref="WarningContent1"
            :obj-data="formdata1"
            style="padding-right:30px"
            @getFormData="getFormData"
          />
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button v-waves @click="handleClose">取 消</el-button>
        <el-button
          v-waves
          :loading="loading1"
          type="primary"
          @click="handleSaveWarn(false)"
        >保 存</el-button
        >
        <el-button
          v-waves
          :loading="loading3"
          type="primary"
          @click="handleSaveWarn(true)"
        >保存并立即触发</el-button
        >
      </span>
    </el-dialog>

    <!-- 新增图表弹窗 -->
    <AddCharts
      ref="AddCharts"
      :param-list="paramList"
      :search-id="formdata.id"
      :chart-type="chartType"
      :chart-obj="chartObj"
      @handleSuccess="getChartsData"
    />

    <!-- 选择查询 -->
    <GroupList ref="GroupList" :reference-type="1" @handleSuccess="getGroupData" />
  </div>
</template>

<script>
import Sortable from 'sortablejs'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import DataSourceConfiguration from './components/DataSourceConfiguration'
import WarningContent from './components/WarningContent'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData, GetUserList } from '@/api/common'
import { deepClone, parseTime } from '@/utils/index'
import { debounce } from 'lodash'
import {
  GetSearchToolList,
  AddSearchTool,
  StopSearchTool,
  StartSearchTool,
  DeleteSearchTool,
  EditSearchTool,
  GetSearchToolParamList,
  GetSearchToolFunctionParamList,
  InitParamFromSqlInfo,
  AddWarningInfoByBacth,
  ExecuteWarningTaskBySearchID,
  GetDropDownList,
  TrySendMessage
} from '@/api/system'
import AddCharts from './components/AddCharts'
import GroupList from './components/GroupList'
import Log from '@/components/Log'

export default {
  name: 'CustomConfigurationPage',
  components: {
    Contextmenu,
    DataSourceConfiguration,
    CommonTable,
    WarningContent,
    AddCharts,
    GroupList,
    Log
  },
  directives: { waves },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      dataLoading: false,
      loading: false,
      dialogVisible: false,
      dialogVisible1: false,
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stop_status: '-1'
      }, // 搜索条件
      searchList: [],
      stop_status: [
        { value: '0', name: '正常', style: 'primary' },
        { value: '1', name: '停用', style: 'danger' },
        { value: '-1', name: '全部' }
      ],
      list: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      baseInfo: {},
      formdata: {
        execute_type: '',
        export_flag: 0,
        search_param_name: '',
        sql_info: '',
        param_list: [],
        warningPageClass: [],
        warning_flag: 0,
        is_executewithnodata: 0,
        viewchart_flag: 0,
        viewchart_list: [],
        specific_field: '',
        memo: '',
        tips: '',
        is_after_end_sum: 0,
        is_default_load: 1
      },
      rules: {
        search_param_name: [
          { required: true, message: '请选择查询名称', trigger: 'change' }
        ],
        execute_type: [
          { required: true, message: '请选择执行类型', trigger: 'change' }
        ],
        sql_info: [
          { required: true, message: '请输入内容', trigger: ['change', 'blur'] }
        ]
      },
      type: 'create',
      disabled: false,
      flag: true,
      multipleSelection: [],
      formdata1: {},
      loading1: false,
      loading2: false,
      loading3: false,
      warning_user_list: [],
      user_options: [],
      user_cc_options: [],
      dialogFormVisible: false,
      formdata2: {
        is_roletoIT: true
      },
      chartType: 0, // 0 新增图表，1 编辑图表
      chartObj: null,
      chartIndex: null,
      paramList: [],
      trySendMessageLoading: false,
      customData: { serviceCode: 'erp', table: 'erpa_search_tools_tbl' },
      warning_user_cc_list: [],
      searchCache: {}, // 用于缓存搜索结果的对象
      warningUserList: {}, // 预警责任人列表
      warningUserCcList: {} // 预警抄送人列表
    }
  },
  watch: {
    formdata: {
      handler(newVal, oldVal) {},
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    deepClone,
    parseTime,
    // 获取列表数据
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      GetSearchToolList({ ...this.listQuery, ...tableListQuery }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
            this.fieldConf = response.data.res_content.field_conf
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
          } else {
            this.$message.error(response.data.res_message)
          }
        }
      )
    },
    // 获取下拉框数据
    getInfo() {
      GetBaseData({
        codetypes:
          'operation_type,execute_type,param_field_type,date_text_default_value,date_text_default_value_new,warning_page_contact'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
      GetUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warning_user_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取参数列表下拉
    getDropDownList() {
      GetDropDownList({ search_id: this.formdata.id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.paramList = response.data.res_content
        } else {
          this.paramList = []
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 查询名称列表远程搜索
    async getSearchList(query) {
      const response = await GetSearchToolFunctionParamList({
        search_name: query
      })
      if (response.data.res_status_code == 0) {
        this.searchList = response.data.res_content
      } else {
        this.$message.error(response.data.res_message)
      }
    },
    // 右键
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
      this.disabled = this.activeTableRow.stop_status == 0
    },
    open() {
      this.$nextTick(() => {
        this.rowDrop()
      })
    },
    async getToolParamList(row) {
      this.dataLoading = true
      const response = await GetSearchToolParamList({ id: row.id })
      if (+response.data.res_status_code === 0) {
        this.formdata = response.data.res_content
        this.formdata.specific_field = this.formdata.specific_field && this.formdata.specific_field.split(',')
        this.getDropDownList()
        if (
          this.formdata.warningPageClass &&
          this.formdata.warningPageClass.length > 0
        ) {
          this.formdata.warningPageClass.forEach(item => {
            if (item.warning_user_list && item.warning_user_list.length > 0) {
              const warning_user_ids = item.warning_user_list.map(element => {
                return element.warning_user_id
              })
              this.$set(item, 'warning_user_ids', warning_user_ids)
            }
            if (item.warning_user_cc_list && item.warning_user_cc_list.length > 0) {
              const warning_user_cc_ids = item.warning_user_cc_list.map(element => {
                return element.warning_user_id
              })
              this.$set(item, 'warning_user_cc_ids', warning_user_cc_ids)
            }
            item.execute_time = this.parseTime(new Date(item.execute_time))
          })
        }
      } else {
        this.$message.error(response.data.res_message)
      }
      this.dataLoading = false
    },
    // 编辑查询
    handleEdit(row) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.type = 'edit'
        this.formdata = Object.assign({}, row)
        this.getSearchList(row.search_name)
        this.getToolParamList(row)
      })
    },
    // 启用 停用
    async handleDisabled(row) {
      await this.$confirm(
        `确认${row.stop_status == 1 ? '启用' : '停用'}?`,
        `确认${row.stop_status == 1 ? '启用' : '停用'}`,
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
      let response
      if (row.stop_status == 0) response = await StopSearchTool({ id: row.id })
      if (row.stop_status == 1) { response = await StartSearchTool({ id: row.id }) }
      if (response.data.res_status_code == 0) {
        this.$message.success('操作成功!')
        this.getList()
      } else {
        this.$message.error(response.data.res_message)
      }
    },
    // 删除查询
    async handleDelete(row) {
      await this.$confirm('确认删除?', '确认删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      const response = await DeleteSearchTool({ id: row.id })
      if (response.data.res_status_code == 0) {
        this.$message.success('删除成功!')
        this.getList()
      } else {
        this.$message.error(response.data.res_message)
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 初始化表单数据
     * @return {*}
     */
    resetFormData() {
      this.formdata.param_list = []
      this.formdata.export_flag = 0
      this.formdata.warning_flag = 0
      this.formdata.is_executewithnodata = 0
      this.formdata.warningPageClass = []
      this.formdata.viewchart_flag = 0
      this.formdata.viewchart_list = []
      this.formdata.specific_field = ''
      this.formdata.is_default_load = 1
    },
    // 新增查询
    handleAdd() {
      this.dialogVisible = true
      this.type = 'create'
      this.resetFormData()
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        if (this.$refs.WarningContent) this.$refs.WarningContent.handleReset()
      })
    },
    check() {
      this.flag = this.formdata.param_list.every(ele => {
        if ((ele.param_type == 'select' || ele.param_type == 'select_multiple') && !ele.data_name) {
          this.$message.warning('类型为下拉框，数据源必填')
          return false
        } else {
          return true
        }
      })
    },
    checkForm(formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate(valid => {
          if (valid) {
            resolve()
          } else reject()
        })
      })
    },
    initParamObj() {
      const paramObj = deepClone(this.formdata)
      if (paramObj.warning_flag == 0) {
        paramObj.warningPageClass = []
      }
      if (paramObj.viewchart_flag == 0) {
        paramObj.viewchart_list = []
      }
      if (paramObj.specific_field) {
        paramObj.specific_field = paramObj.specific_field.join(',')
      }
      return paramObj
    },
    // 保存
    handleSave(execute) {
      const list = []
      list.push(this.checkForm('ruleForm'), this.checkForm('form'))
      if (this.$refs.warnForm) list.push(this.checkForm('warnForm'))
      if (this.$refs.chartForm) list.push(this.checkForm('chartForm'))
      Promise.all(list)
        .then(async() => {
          this.check()
          if (!this.flag) return
          if (execute) {
            this.loading2 = true
          } else {
            this.loading = true
          }
          this.formdata.is_execute = execute
          const paramObj = this.initParamObj()
          let response
          if (this.type && this.type === 'create') {
            response = await AddSearchTool(paramObj)
          }
          if (this.type && this.type === 'edit') { response = await EditSearchTool(paramObj) }
          if (response.data.res_status_code == 0) {
            this.dialogVisible = false
            this.getList()
            this.$message.success('保存成功')
          } else {
            this.$message.error(response.data.res_message)
          }
          this.loading = false
          this.loading2 = false
        })
        .catch(e => {
          return e
        })
    },
    addData(type) {
      if (type == 0) {
        // 新增参数
        this.formdata.param_list.push({
          param_type: 'text',
          param_priority: this.formdata.param_list.length,
          onlyId: Math.random()
            .toString(36)
            .substr(2)
        })
      } else if (type == 1) {
        // 新增预警
        this.formdata.warningPageClass.push({
          warning_contact: 'email',
          execute_unit: '',
          execute_num: '',
          next_execute_time: '',
          execute_time: '',
          warning_user_list: [],
          warning_user_ids: [],
          warning_user_cc_list: [],
          warning_user_cc_ids: [],
          onlyId: Math.random()
            .toString(36)
            .substr(2)
        })
      } else if (type == 2) {
        // 新增图表
        this.$refs.AddCharts.handleDiaShow()
        this.chartType = 0
      }
    },
    delData(index, type) {
      if (type == 0) {
        // 删除参数
        this.formdata.param_list.splice(index, 1)
      } else if (type == 1) {
        // 删除预警数据
        this.formdata.warningPageClass.splice(index, 1)
      } else if (type == 2) {
        // 删除图表
        this.formdata.viewchart_list.splice(index, 1)
      }
    },
    // 初始化
    initData() {
      this.checkForm('ruleForm')
        .then(() => {
          const sql_info = this.formdata.sql_info
          InitParamFromSqlInfo({ sql_info }).then(response => {
            this.formdata.param_list = []
            if (response.data.res_status_code == 0) {
              const object = response.data.res_content
              for (const key in object) {
                this.formdata.param_list.push({
                  param_field_name: key,
                  param_desc: key,
                  param_type: 'text'
                })
              }
            } else {
              this.$message.error(response.data.res_message)
            }
          })
        })
        .catch(e => {
          return e
        })
    },
    cellName({ row, column, rowIndex, columnIndex }) {
      if (column.property == 'drag') {
        return 'el_drag_cell'
      }
    },
    // 行拖拽
    rowDrop() {
      const elList = document.querySelectorAll(
        '.droptable>.el-table__body-wrapper > table > tbody'
      )
      // 参数列表
      this.sortable = Sortable.create(elList[0], {
        ghostClass: 'sortable-ghost', // Class name for the drop placeholder,
        handle: '.el_drag_cell',
        setData: function(dataTransfer) {
          dataTransfer.setData('Text', '')
        },
        onEnd: evt => {
          const targetRow = this.formdata.param_list.splice(evt.oldIndex, 1)[0]
          this.formdata.param_list.splice(evt.newIndex, 0, targetRow)
          this.formdata.param_list.forEach((item, index) => {
            item.param_priority = index
          })
        }
      })
      // 图表列表
      if (elList[1]) {
        this.sortable1 = Sortable.create(elList[1], {
          ghostClass: 'sortable-ghost', // Class name for the drop placeholder,
          handle: '.el_drag_cell',
          setData: function(dataTransfer) {
            dataTransfer.setData('Text', '')
          },
          onEnd: evt => {
            const targetRow = this.formdata.viewchart_list.splice(evt.oldIndex, 1)[0]
            this.formdata.viewchart_list.splice(evt.newIndex, 0, targetRow)
            this.formdata.viewchart_list.forEach((item, index) => {
              item.view_orderby = index
            })
          }
        })
      }
    },
    changeType(row) {
      const returnVal = []
      this.stop_status &&
        this.stop_status.forEach(element => {
          if (element.value == row.stop_status) {
            returnVal.push(element.name)
            returnVal.push(element.value)
            returnVal.push(element.style)
          }
        })
      return returnVal
    },
    async openDataSource(e, row, index) {
      this.index = index
      this.$refs.DataSourceConfiguration.handleOpenDialog()
    },
    // 获取数据源
    getDataSource(item) {
      this.formdata.param_list.forEach((ele, index) => {
        if (index == this.index) {
          ele.data_name = item.data_name
          ele.data_source_id = item.id
          ele.data_source_code = item.data_source_code
          this.$set(this.formdata.param_list, index, ele)
        }
      })
    },
    // 获取预警内容
    getFormData(val) {
      if (this.type == 'warning') {
        this.formdata1 = Object.assign(this.formdata1, val)
      } else {
        this.formdata.warningPageClass[0] = Object.assign(
          this.formdata.warningPageClass[0],
          val
        )
      }
    },
    handleClose() {
      this.dialogVisible1 = false
      this.$nextTick(() => {
        this.$refs.WarningContent1.handleReset()
      })
    },
    handleWarn() {
      this.dialogVisible1 = true
      this.type = 'warning'
      this.$nextTick(() => {
        this.$refs.WarningContent1.handleReset()
      })
    },
    // 保存预警通知内容
    async handleSaveWarn(execute) {
      await this.$refs.WarningContent1.handleSure()
      if (execute) {
        this.loading3 = true
      } else {
        this.loading1 = true
      }
      const search_Ids = this.multipleSelection.map(item => {
        if (item) return item.id
      })
      this.formdata1.is_execute = execute
      const response = await AddWarningInfoByBacth({
        search_Ids,
        ...this.formdata1
      })
      if (+response.data.res_status_code === 0) {
        this.dialogVisible1 = false
        this.multipleSelection = []
        this.$refs.commonTable.tableclearSelection()
        this.getList()
        this.$message.success('保存成功')
      } else {
        this.$message.error(response.data.res_message)
      }
      this.loading1 = false
      this.loading3 = false
    },
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    selectInit(row, index) {
      return true
    },
    handleSelectionChangeAll(data) {
      // let cpdata = deepClone(data);
    },
    selectChange() {},
    // 触发预警
    async triggerWarning(type) {
      let search_ids
      if (type == 0) {
        // 右键触发
        search_ids = [this.activeTableRow.id]
      } else {
        // 多选触发
        search_ids = this.multipleSelection.map(item => {
          if (item) return item.id
        })
      }
      await this.$confirm('是否立刻触发预警?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      const response = await ExecuteWarningTaskBySearchID({ search_ids })
      if (response.data.res_status_code == 0) {
        this.$message.success('触发成功!')
        this.getList()
      } else {
        this.$message.error(response.data.res_message)
      }
    },
    // 检查频次变化，清空检查时间
    handleChange(row) {
      if (row.execute_time) {
        row.execute_time = null
      }
    },
    async remoteGetUser(query, type, index) {
      const userList = type > 1 ? 'warning_user_cc_list' : 'warning_user_list'
      if (query !== '') {
        const result = await this.getUserList(query)
        if (result) {
          if (!this[userList][index]) this[userList][index] = []
          this[userList][index] = [...result, ...this.formdata.warningPageClass[index][userList]].filter(item => {
            return !this.formdata.warningPageClass[index][userList].some(selectedItem => selectedItem.id === item.id)
          })
        }
      } else {
        // this.formdata.warningPageClass[index][userList] = []
      }
    },

    getUserList: async function(query) {
      try {
        const response = await GetUserList({ user_name: query, page_size: 999999, page_no: 1 })
        if (response.data.res_status_code === '0') {
          return response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
          return []
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: error.message,
          duration: '5000'
        })
        return []
      }
    },
    // 预警责任人list
    handleWarnUserChange(type) {
    // 先把 this.warning_user_list 转换为一个 id 为 key 的对象，这样查找的时间复杂度为 O(1)
      const userMap = this.warning_user_list.reduce((map, user) => {
        map[user.id] = {
          warning_user_id: user.id,
          warning_user_name: user.user_name
        }
        return map
      }, {})

      this.formdata.warningPageClass.forEach(item => {
        // 使用 map 对象进行查找，替代 filter 和 map 操作
        if (type === 1 && item.warning_user_ids && item.warning_user_ids.length > 0) {
          item.warning_user_list = item.warning_user_ids
            .map(id => userMap[id])
            .filter(Boolean) // 过滤可能的 undefined
        }
        if (type === 2 && item.warning_user_cc_ids && item.warning_user_cc_ids.length > 0) {
          item.warning_user_cc_list = item.warning_user_cc_ids
            .map(id => userMap[id])
            .filter(Boolean) // 过滤可能的 undefined
        }
      })
    },

    // 打开分组弹框
    handleOpen() {
      this.$refs.GroupList.handleDiaShow()
    },
    // 获取图表的数据
    getChartsData(val) {
      const obj = Object.assign({}, val)
      if (this.chartType == 0) {
        if (!this.formdata.viewchart_list) {
          this.formdata.viewchart_list = []
        }
        obj.onlyId = Math.random()
          .toString(36)
          .substr(2)
        this.formdata.viewchart_list.push(obj)
      } else {
        this.formdata.viewchart_list[this.chartIndex] = {}
        this.$set(this.formdata.viewchart_list, this.chartIndex, obj)
      }
    },
    getGroupData(val) {
      const obj = deepClone(val[0])
      this.$set(this.formdata, 'search_param_name', obj.category_code)
      // this.$set(this.formdata, "search_name", obj.category_label);
      this.getSearchList(obj.category_label)
    },
    // 编辑图表
    handleEditChart(row, index) {
      this.chartIndex = index
      this.$nextTick(() => {
        this.$refs.AddCharts.handleDiaShow()
        this.chartType = 1
        this.chartObj = Object.assign({}, row)
      })
    },
    // 试发送
    trySendMessage() {
      if (!this.formdata.warningPageClass || !this.formdata.warningPageClass.length) return
      const list = []
      if (this.$refs.warnForm) list.push(this.checkForm('warnForm'))
      Promise.all(list)
        .then(async() => {
          this.trySendMessageLoading = true
          const paramObj = this.initParamObj()
          const response = await TrySendMessage(paramObj)
          if (+response.data.res_status_code === 0) {
            this.$message.success('发送成功')
          } else {
            this.$message.error(response.data.res_message)
          }
          this.trySendMessageLoading = false
        })
        .catch(e => {
          return e
        })
    },
    getRowKey(row) {
      if (row.id) {
        return row.id
      } else {
        return row.onlyId
      }
    },
    handleParamTypeChange(val, row) {
      // 参数类型change清空默认值
      val && this.$set(row, 'param_default_value', '')
    }
  }
}
</script>

<style lang="scss" scoped>
.el-popper[x-placement^="top"].el-time-panel {
  width: 20% !important;
}
.is-create /deep/ {
  .el-dialog__body {
    max-height: 80vh;
    overflow: hidden;
    overflow-y: auto;
  }
  .el-row:nth-child(1) .el-select,
  .el-row:nth-child(1) .el-date-editor.el-input {
    width: 40% !important;
  }
  .el-textarea {
    width: 80%;
  }
  .el-tag {
    border-radius: 10px;
    padding: 0 8px;
  }
  .el-form-item--mini.el-form-item {
    margin-bottom: 2px;
    margin-top: 2px;
  }
  .ico {
    font-size: 16px;
    margin-top: 1px;
  }
  .el-input--suffix .el-input__inner {
    padding-right: 44px;
  }
}
.mb10 {
  margin-bottom: 10px;
}
/deep/ .el-icon-star-on{
  color: #f4e768;
}
/deep/ .el-input-number .el-input__inner{
  text-align: left;
}
/deep/ .hiddle-checkbox-input{
  .el-checkbox__input{
    display: none;
  }
  .el-checkbox__label{
    padding-left: 0;
  }
}
/deep/ .text-ellipsis span{
  width: 100%;
  display: inline-block;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
</style>
