---
id: "PV-EXT-modulos_sql"
titulo: "Extracción: modulos_sql"
tipo: "evidencia"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Definición SQL completa de vistas y procedimientos (91 filas)."
generado_por: "herramientas/extraer_bd.md"
actualizado: "2026-11-29"
tags: ["puntov/datos-maquina"]
---

# Extracción: modulos_sql

Definición SQL completa de vistas y procedimientos (91 filas). Evidencia de nivel 4 generada por `herramientas/extraer_bd.md`. **No editar a mano.**

```csv
"nombre","tipo","is_ms_shipped","definition"
"dt_addtosourcecontrol","P","True","create proc dbo.dt_addtosourcecontrol
    @vchSourceSafeINI varchar(255) = '',
    @vchProjectName   varchar(255) ='',
    @vchComment       varchar(255) ='',
    @vchLoginName     varchar(255) ='',
    @vchPassword      varchar(255) =''

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId = 0

declare @iStreamObjectId int
select @iStreamObjectId = 0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

declare @vchDatabaseName varchar(255)
select @vchDatabaseName = db_name()

declare @iReturnValue int
select @iReturnValue = 0

declare @iPropertyObjectId int
declare @vchParentId varchar(255)

declare @iObjectCount int
select @iObjectCount = 0

    exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
    if @iReturn <> 0 GOTO E_OAError


    /* Create Project in SS */
    exec @iReturn = sp_OAMethod @iObjectId,
                                'AddProjectToSourceSafe',
                                NULL,
                                @vchSourceSafeINI,
                                @vchProjectName output,
                                @@SERVERNAME,
                                @vchDatabaseName,
                                @vchLoginName,
                                @vchPassword,
                                @vchComment


    if @iReturn <> 0 GOTO E_OAError

    exec @iReturn = sp_OAGetProperty @iObjectId, 'GetStreamObject', @iStreamObjectId OUT

    if @iReturn <> 0 GOTO E_OAError

    /* Set Database Properties */

    begin tran SetProperties

    /* add high level object */

    exec @iPropertyObjectId = dbo.dt_adduserobject_vcs 'VCSProjectID'

    select @vchParentId = CONVERT(varchar(255),@iPropertyObjectId)

    exec dbo.dt_setpropertybyid @iPropertyObjectId, 'VCSProjectID', @vchParentId , NULL
    exec dbo.dt_setpropertybyid @iPropertyObjectId, 'VCSProject' , @vchProjectName , NULL
    exec dbo.dt_setpropertybyid @iPropertyObjectId, 'VCSSourceSafeINI' , @vchSourceSafeINI , NULL
    exec dbo.dt_setpropertybyid @iPropertyObjectId, 'VCSSQLServer', @@SERVERNAME, NULL
    exec dbo.dt_setpropertybyid @iPropertyObjectId, 'VCSSQLDatabase', @vchDatabaseName, NULL

    if @@error <> 0 GOTO E_General_Error

    commit tran SetProperties

    declare cursorProcNames cursor for
        select convert(varchar(255), name) from sysobjects where type = 'P' and name not like 'dt_%'
    open cursorProcNames

    while 1 = 1
    begin
        declare @vchProcName varchar(255)
        fetch next from cursorProcNames into @vchProcName
        if @@fetch_status <> 0
            break

        select colid, text into #ProcLines
        from syscomments
        where id = object_id(@vchProcName)
        order by colid

        declare @iCurProcLine int
        declare @iProcLines int
        select @iCurProcLine = 1
        select @iProcLines = (select count(*) from #ProcLines)
        while @iCurProcLine <= @iProcLines
        begin
            declare @pos int
            select @pos = 1
            declare @iCurLineSize int
            select @iCurLineSize = len((select text from #ProcLines where colid = @iCurProcLine))
            while @pos <= @iCurLineSize
            begin
                declare @vchProcLinePiece varchar(255)
                select @vchProcLinePiece = convert(varchar(255),
                    substring((select text from #ProcLines where colid = @iCurProcLine),
                              @pos, 255 ))
                exec @iReturn = sp_OAMethod @iStreamObjectId, 'AddStream', @iReturnValue OUT, @vchProcLinePiece
                if @iReturn <> 0 GOTO E_OAError
                select @pos = @pos + 255
            end
            select @iCurProcLine = @iCurProcLine + 1
        end
        drop table #ProcLines

        exec @iReturn = sp_OAMethod @iObjectId,
                                    'CheckIn_StoredProcedure',
                                    NULL,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sServerName = @@SERVERNAME,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sObjectName = @vchProcName,
                                    @sComment = @vchComment,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword,
                                    @iVCSFlags = 0,
                                    @iActionFlag = 0,
                                    @sStream = ''

        if @iReturn = 0 select @iObjectCount = @iObjectCount + 1

    end

CleanUp:
	close cursorProcNames
	deallocate cursorProcNames
    select @vchProjectName
    select @iObjectCount
    return

E_General_Error:
    /* this is an all or nothing.  No specific error messages */
    goto CleanUp

E_OAError:
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    goto CleanUp


"
"dt_addtosourcecontrol_u","P","True","create proc dbo.dt_addtosourcecontrol_u
    @vchSourceSafeINI nvarchar(255) = '',
    @vchProjectName   nvarchar(255) ='',
    @vchComment       nvarchar(255) ='',
    @vchLoginName     nvarchar(255) ='',
    @vchPassword      nvarchar(255) =''

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId = 0

declare @iStreamObjectId int
select @iStreamObjectId = 0

declare @VSSGUID nvarchar(100)
select @VSSGUID = N'SQLVersionControl.VCS_SQL'

declare @vchDatabaseName varchar(255)
select @vchDatabaseName = db_name()

declare @iReturnValue int
select @iReturnValue = 0

declare @iPropertyObjectId int
declare @vchParentId nvarchar(255)

declare @iObjectCount int
select @iObjectCount = 0

    exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
    if @iReturn <> 0 GOTO E_OAError


    /* Create Project in SS */
    exec @iReturn = sp_OAMethod @iObjectId,
                                'AddProjectToSourceSafe',
                                NULL,
                                @vchSourceSafeINI,
                                @vchProjectName output,
                                @@SERVERNAME,
                                @vchDatabaseName,
                                @vchLoginName,
                                @vchPassword,
                                @vchComment


    if @iReturn <> 0 GOTO E_OAError

    exec @iReturn = sp_OAGetProperty @iObjectId, N'GetStreamObject', @iStreamObjectId OUT

    if @iReturn <> 0 GOTO E_OAError

    /* Set Database Properties */

    begin tran SetProperties

    /* add high level object */

    exec @iPropertyObjectId = dbo.dt_adduserobject_vcs 'VCSProjectID'

    select @vchParentId = CONVERT(nvarchar(255),@iPropertyObjectId)

    exec dbo.dt_setpropertybyid_u @iPropertyObjectId, 'VCSProjectID', @vchParentId , NULL
    exec dbo.dt_setpropertybyid_u @iPropertyObjectId, 'VCSProject' , @vchProjectName , NULL
    exec dbo.dt_setpropertybyid_u @iPropertyObjectId, 'VCSSourceSafeINI' , @vchSourceSafeINI , NULL
    exec dbo.dt_setpropertybyid_u @iPropertyObjectId, 'VCSSQLServer', @@SERVERNAME, NULL
    exec dbo.dt_setpropertybyid_u @iPropertyObjectId, 'VCSSQLDatabase', @vchDatabaseName, NULL

    if @@error <> 0 GOTO E_General_Error

    commit tran SetProperties

    declare cursorProcNames cursor for
        select convert(nvarchar(255), name) from sysobjects where type = N'P' and name not like N'dt_%'
    open cursorProcNames

    while 1 = 1
    begin
        declare @vchProcName nvarchar(255)
        fetch next from cursorProcNames into @vchProcName
        if @@fetch_status <> 0
            break

        select colid, text into #ProcLines
        from syscomments
        where id = object_id(@vchProcName)
        order by colid

        declare @iCurProcLine int
        declare @iProcLines int
        select @iCurProcLine = 1
        select @iProcLines = (select count(*) from #ProcLines)
        while @iCurProcLine <= @iProcLines
        begin
            declare @pos int
            select @pos = 1
            declare @iCurLineSize int
            select @iCurLineSize = len((select text from #ProcLines where colid = @iCurProcLine))
            while @pos <= @iCurLineSize
            begin
                declare @vchProcLinePiece nvarchar(255)
                select @vchProcLinePiece = convert(nvarchar(255),
                    substring((select text from #ProcLines where colid = @iCurProcLine),
                              @pos, 255 ))
                exec @iReturn = sp_OAMethod @iStreamObjectId, N'AddStream', @iReturnValue OUT, @vchProcLinePiece
                if @iReturn <> 0 GOTO E_OAError
                select @pos = @pos + 255
            end
            select @iCurProcLine = @iCurProcLine + 1
        end
        drop table #ProcLines

        exec @iReturn = sp_OAMethod @iObjectId,
                                    'CheckIn_StoredProcedure',
                                    NULL,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sServerName = @@SERVERNAME,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sObjectName = @vchProcName,
                                    @sComment = @vchComment,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword,
                                    @iVCSFlags = 0,
                                    @iActionFlag = 0,
                                    @sStream = ''

        if @iReturn = 0 select @iObjectCount = @iObjectCount + 1

    end

CleanUp:
	close cursorProcNames
	deallocate cursorProcNames
    select @vchProjectName
    select @iObjectCount
    return

E_General_Error:
    /* this is an all or nothing.  No specific error messages */
    goto CleanUp

E_OAError:
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    goto CleanUp


"
"dt_adduserobject","P","True","/*
**	Add an object to the dtproperties table
*/
create procedure dbo.dt_adduserobject
as
	set nocount on
	/*
	** Create the user object if it does not exist already
	*/
	begin transaction
		insert dbo.dtproperties (property) VALUES ('DtgSchemaOBJECT')
		update dbo.dtproperties set objectid=@@identity 
			where id=@@identity and property='DtgSchemaOBJECT'
	commit
	return @@identity
"
"dt_adduserobject_vcs","P","True","create procedure dbo.dt_adduserobject_vcs
    @vchProperty varchar(64)

as

set nocount on

declare @iReturn int
    /*
    ** Create the user object if it does not exist already
    */
    begin transaction
        select @iReturn = objectid from dbo.dtproperties where property = @vchProperty
        if @iReturn IS NULL
        begin
            insert dbo.dtproperties (property) VALUES (@vchProperty)
            update dbo.dtproperties set objectid=@@identity
                    where id=@@identity and property=@vchProperty
            select @iReturn = @@identity
        end
    commit
    return @iReturn


"
"dt_checkinobject","P","True","create proc dbo.dt_checkinobject
    @chObjectType  char(4),
    @vchObjectName varchar(255),
    @vchComment    varchar(255)='',
    @vchLoginName  varchar(255),
    @vchPassword   varchar(255)='',
    @iVCSFlags     int = 0,
    @iActionFlag   int = 0,   /* 0 => AddFile, 1 => CheckIn */
    @txStream1     Text = '', /* There is a bug that if items are NULL they do not pass to OLE servers */
    @txStream2     Text = '',
    @txStream3     Text = ''


as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId = 0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'


declare @iPropertyObjectId int
select @iPropertyObjectId  = 0

    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   varchar(255)
    declare @vchSourceSafeINI varchar(255)
    declare @vchServerName    varchar(255)
    declare @vchDatabaseName  varchar(255)
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        if @iActionFlag = 1
        begin
            /* Procedure Can have up to three streams
            Drop Stream, Create Stream, GRANT stream */

            begin tran compile_all

            /* try to compile the streams */
            exec (@txStream1)
            if @@error <> 0 GOTO E_Compile_Fail

            exec (@txStream2)
            if @@error <> 0 GOTO E_Compile_Fail

            exec (@txStream3)
            if @@error <> 0 GOTO E_Compile_Fail
        end

        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
        if @iReturn <> 0 GOTO E_OAError

        if @iActionFlag = 1
        begin
            exec @iReturn = sp_OAMethod @iObjectId,
                                        'CheckIn_StoredProcedure',
                                        NULL,
                                        @sProjectName = @vchProjectName,
                                        @sSourceSafeINI = @vchSourceSafeINI,
                                        @sServerName = @vchServerName,
                                        @sDatabaseName = @vchDatabaseName,
                                        @sObjectName = @vchObjectName,
                                        @sComment = @vchComment,
                                        @sLoginName = @vchLoginName,
                                        @sPassword = @vchPassword,
                                        @iVCSFlags = @iVCSFlags,
                                        @iActionFlag = @iActionFlag,
                                        @sStream = @txStream2
        end
        else
        begin
            declare @iStreamObjectId int
            declare @iReturnValue int

            exec @iReturn = sp_OAGetProperty @iObjectId, 'GetStreamObject', @iStreamObjectId OUT
            if @iReturn <> 0 GOTO E_OAError

            select colid, text into #ProcLines
            from syscomments
            where id = object_id(@vchObjectName)
            order by colid

            declare @iCurProcLine int
            declare @iProcLines int
            select @iCurProcLine = 1
            select @iProcLines = (select count(*) from #ProcLines)
            while @iCurProcLine <= @iProcLines
            begin
                declare @pos int
                select @pos = 1
                declare @iCurLineSize int
                select @iCurLineSize = len((select text from #ProcLines where colid = @iCurProcLine))
                while @pos <= @iCurLineSize
                begin
                    declare @vchProcLinePiece varchar(255)
                    select @vchProcLinePiece = convert(varchar(255),
                        substring((select text from #ProcLines where colid = @iCurProcLine),
                                  @pos, 255 ))
                    exec @iReturn = sp_OAMethod @iStreamObjectId, 'AddStream', @iReturnValue OUT, @vchProcLinePiece
                    if @iReturn <> 0 GOTO E_OAError
                    select @pos = @pos + 255
                end
                select @iCurProcLine = @iCurProcLine + 1
            end
            drop table #ProcLines

            exec @iReturn = sp_OAMethod @iObjectId,
                                        'CheckIn_StoredProcedure',
                                        NULL,
                                        @sProjectName = @vchProjectName,
                                        @sSourceSafeINI = @vchSourceSafeINI,
                                        @sServerName = @vchServerName,
                                        @sDatabaseName = @vchDatabaseName,
                                        @sObjectName = @vchObjectName,
                                        @sComment = @vchComment,
                                        @sLoginName = @vchLoginName,
                                        @sPassword = @vchPassword,
                                        @iVCSFlags = @iVCSFlags,
                                        @iActionFlag = @iActionFlag,
                                        @sStream = ''
        end

        if @iReturn <> 0 GOTO E_OAError

        if @iActionFlag = 1
        begin
            commit tran compile_all
            if @@error <> 0 GOTO E_Compile_Fail
        end

    end

CleanUp:
    return

E_Compile_Fail:
    declare @lerror int
    select @lerror = @@error
    rollback tran compile_all
    RAISERROR (@lerror,16,-1)
    goto CleanUp

E_OAError:
    if @iActionFlag = 1 rollback tran compile_all
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    goto CleanUp


"
"dt_checkinobject_u","P","True","create proc dbo.dt_checkinobject_u
    @chObjectType  char(4),
    @vchObjectName nvarchar(255),
    @vchComment    nvarchar(255)='',
    @vchLoginName  nvarchar(255),
    @vchPassword   nvarchar(255)='',
    @iVCSFlags     int = 0,
    @iActionFlag   int = 0,   /* 0 => AddFile, 1 => CheckIn */
    @txStream1     Text = '', /* There is a bug that if items are NULL they do not pass to OLE servers */
    @txStream2     Text = '',
    @txStream3     Text = ''


as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId = 0

declare @VSSGUID nvarchar(100)
select @VSSGUID = N'SQLVersionControl.VCS_SQL'


declare @iPropertyObjectId int
select @iPropertyObjectId  = 0

    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   nvarchar(255)
    declare @vchSourceSafeINI nvarchar(255)
    declare @vchServerName    nvarchar(255)
    declare @vchDatabaseName  nvarchar(255)
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        if @iActionFlag = 1
        begin
            /* Procedure Can have up to three streams
            Drop Stream, Create Stream, GRANT stream */

            begin tran compile_all

            /* try to compile the streams */
            exec (@txStream1)
            if @@error <> 0 GOTO E_Compile_Fail

            exec (@txStream2)
            if @@error <> 0 GOTO E_Compile_Fail

            exec (@txStream3)
            if @@error <> 0 GOTO E_Compile_Fail
        end

        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
        if @iReturn <> 0 GOTO E_OAError

        if @iActionFlag = 1
        begin
            exec @iReturn = sp_OAMethod @iObjectId,
                                        N'CheckIn_StoredProcedure',
                                        NULL,
                                        @sProjectName = @vchProjectName,
                                        @sSourceSafeINI = @vchSourceSafeINI,
                                        @sServerName = @vchServerName,
                                        @sDatabaseName = @vchDatabaseName,
                                        @sObjectName = @vchObjectName,
                                        @sComment = @vchComment,
                                        @sLoginName = @vchLoginName,
                                        @sPassword = @vchPassword,
                                        @iVCSFlags = @iVCSFlags,
                                        @iActionFlag = @iActionFlag,
                                        @sStream = @txStream2
        end
        else
        begin
            declare @iStreamObjectId int
            declare @iReturnValue int

            exec @iReturn = sp_OAGetProperty @iObjectId, N'GetStreamObject', @iStreamObjectId OUT
            if @iReturn <> 0 GOTO E_OAError

            select colid, text into #ProcLines
            from syscomments
            where id = object_id(@vchObjectName)
            order by colid

            declare @iCurProcLine int
            declare @iProcLines int
            select @iCurProcLine = 1
            select @iProcLines = (select count(*) from #ProcLines)
            while @iCurProcLine <= @iProcLines
            begin
                declare @pos int
                select @pos = 1
                declare @iCurLineSize int
                select @iCurLineSize = len((select text from #ProcLines where colid = @iCurProcLine))
                while @pos <= @iCurLineSize
                begin
                    declare @vchProcLinePiece nvarchar(255)
                    select @vchProcLinePiece = convert(nvarchar(255),
                        substring((select text from #ProcLines where colid = @iCurProcLine),
                                  @pos, 255 ))
                    exec @iReturn = sp_OAMethod @iStreamObjectId, N'AddStream', @iReturnValue OUT, @vchProcLinePiece
                    if @iReturn <> 0 GOTO E_OAError
                    select @pos = @pos + 255
                end
                select @iCurProcLine = @iCurProcLine + 1
            end
            drop table #ProcLines

            exec @iReturn = sp_OAMethod @iObjectId,
                                        N'CheckIn_StoredProcedure',
                                        NULL,
                                        @sProjectName = @vchProjectName,
                                        @sSourceSafeINI = @vchSourceSafeINI,
                                        @sServerName = @vchServerName,
                                        @sDatabaseName = @vchDatabaseName,
                                        @sObjectName = @vchObjectName,
                                        @sComment = @vchComment,
                                        @sLoginName = @vchLoginName,
                                        @sPassword = @vchPassword,
                                        @iVCSFlags = @iVCSFlags,
                                        @iActionFlag = @iActionFlag,
                                        @sStream = ''
        end

        if @iReturn <> 0 GOTO E_OAError

        if @iActionFlag = 1
        begin
            commit tran compile_all
            if @@error <> 0 GOTO E_Compile_Fail
        end

    end

CleanUp:
    return

E_Compile_Fail:
    declare @lerror int
    select @lerror = @@error
    rollback tran compile_all
    RAISERROR (@lerror,16,-1)
    goto CleanUp

E_OAError:
    if @iActionFlag = 1 rollback tran compile_all
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    goto CleanUp


"
"dt_checkoutobject","P","True","create proc dbo.dt_checkoutobject
    @chObjectType  char(4),
    @vchObjectName varchar(255),
    @vchComment    varchar(255),
    @vchLoginName  varchar(255),
    @vchPassword   varchar(255),
    @iVCSFlags     int = 0,
    @iActionFlag   int = 0/* 0 => Checkout, 1 => GetLatest, 2 => UndoCheckOut */

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

declare @iReturnValue int
select @iReturnValue = 0

declare @vchTempText varchar(255)

/* this is for our strings */
declare @iStreamObjectId int
select @iStreamObjectId = 0

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   varchar(255)
    declare @vchSourceSafeINI varchar(255)
    declare @vchServerName    varchar(255)
    declare @vchDatabaseName  varchar(255)
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        /* Procedure Can have up to three streams
           Drop Stream, Create Stream, GRANT stream */

        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAMethod @iObjectId,
                                    'CheckOut_StoredProcedure',
                                    NULL,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sObjectName = @vchObjectName,
                                    @sServerName = @vchServerName,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sComment = @vchComment,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword,
                                    @iVCSFlags = @iVCSFlags,
                                    @iActionFlag = @iActionFlag

        if @iReturn <> 0 GOTO E_OAError


        exec @iReturn = sp_OAGetProperty @iObjectId, 'GetStreamObject', @iStreamObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        create table #commenttext (id int identity, sourcecode varchar(255))


        select @vchTempText = 'STUB'
        while @vchTempText IS NOT NULL
        begin
            exec @iReturn = sp_OAMethod @iStreamObjectId, 'GetStream', @iReturnValue OUT, @vchTempText OUT
            if @iReturn <> 0 GOTO E_OAError

            if (@vchTempText IS NOT NULL) insert into #commenttext (sourcecode) select @vchTempText
        end

        select 'VCS'=sourcecode from #commenttext order by id
        select 'SQL'=text from syscomments where id = object_id(@vchObjectName) order by colid

    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    GOTO CleanUp


"
"dt_checkoutobject_u","P","True","create proc dbo.dt_checkoutobject_u
    @chObjectType  char(4),
    @vchObjectName nvarchar(255),
    @vchComment    nvarchar(255),
    @vchLoginName  nvarchar(255),
    @vchPassword   nvarchar(255),
    @iVCSFlags     int = 0,
    @iActionFlag   int = 0/* 0 => Checkout, 1 => GetLatest, 2 => UndoCheckOut */

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID nvarchar(100)
select @VSSGUID = N'SQLVersionControl.VCS_SQL'

declare @iReturnValue int
select @iReturnValue = 0

declare @vchTempText nvarchar(255)

/* this is for our strings */
declare @iStreamObjectId int
select @iStreamObjectId = 0

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   nvarchar(255)
    declare @vchSourceSafeINI nvarchar(255)
    declare @vchServerName    nvarchar(255)
    declare @vchDatabaseName  nvarchar(255)
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        /* Procedure Can have up to three streams
           Drop Stream, Create Stream, GRANT stream */

        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAMethod @iObjectId,
                                    N'CheckOut_StoredProcedure',
                                    NULL,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sObjectName = @vchObjectName,
                                    @sServerName = @vchServerName,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sComment = @vchComment,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword,
                                    @iVCSFlags = @iVCSFlags,
                                    @iActionFlag = @iActionFlag

        if @iReturn <> 0 GOTO E_OAError


        exec @iReturn = sp_OAGetProperty @iObjectId, N'GetStreamObject', @iStreamObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        create table #commenttext (id int identity, sourcecode nvarchar(255))


        select @vchTempText = N'STUB'
        while @vchTempText IS NOT NULL
        begin
            exec @iReturn = sp_OAMethod @iStreamObjectId, N'GetStream', @iReturnValue OUT, @vchTempText OUT
            if @iReturn <> 0 GOTO E_OAError

            if (@vchTempText IS NOT NULL) insert into #commenttext (sourcecode) select @vchTempText
        end

        select N'VCS'=sourcecode from #commenttext order by id
        select N'SQL'=text from syscomments where id = object_id(@vchObjectName) order by colid

    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    GOTO CleanUp


"
"dt_displayoaerror","P","True","CREATE PROCEDURE dbo.dt_displayoaerror
    @iObject int,
    @iresult int
as

set nocount on

declare @vchOutput      varchar(255)
declare @hr             int
declare @vchSource      varchar(255)
declare @vchDescription varchar(255)

    exec @hr = sp_OAGetErrorInfo @iObject, @vchSource OUT, @vchDescription OUT

    select @vchOutput = @vchSource + ': ' + @vchDescription
    raiserror (@vchOutput,16,-1)

    return

"
"dt_displayoaerror_u","P","True","CREATE PROCEDURE dbo.dt_displayoaerror_u
    @iObject int,
    @iresult int
as

set nocount on

declare @vchOutput      nvarchar(255)
declare @hr             int
declare @vchSource      nvarchar(255)
declare @vchDescription nvarchar(255)

    exec @hr = sp_OAGetErrorInfo @iObject, @vchSource OUT, @vchDescription OUT

    select @vchOutput = @vchSource + ': ' + @vchDescription
    raiserror (@vchOutput,16,-1)

    return

"
"dt_droppropertiesbyid","P","True","/*
**	Drop one or all the associated properties of an object or an attribute 
**
**	dt_dropproperties objid, null or '' -- drop all properties of the object itself
**	dt_dropproperties objid, property -- drop the property
*/
create procedure dbo.dt_droppropertiesbyid
	@id int,
	@property varchar(64)
as
	set nocount on

	if (@property is null) or (@property = '')
		delete from dbo.dtproperties where objectid=@id
	else
		delete from dbo.dtproperties 
			where objectid=@id and property=@property

"
"dt_dropuserobjectbyid","P","True","/*
**	Drop an object from the dbo.dtproperties table
*/
create procedure dbo.dt_dropuserobjectbyid
	@id int
as
	set nocount on
	delete from dbo.dtproperties where objectid=@id
"
"dt_generateansiname","P","True","/* 
**	Generate an ansi name that is unique in the dtproperties.value column 
*/ 
create procedure dbo.dt_generateansiname(@name varchar(255) output) 
as 
	declare @prologue varchar(20) 
	declare @indexstring varchar(20) 
	declare @index integer 
 
	set @prologue = 'MSDT-A-' 
	set @index = 1 
 
	while 1 = 1 
	begin 
		set @indexstring = cast(@index as varchar(20)) 
		set @name = @prologue + @indexstring 
		if not exists (select value from dtproperties where value = @name) 
			break 
		 
		set @index = @index + 1 
 
		if (@index = 10000) 
			goto TooMany 
	end 
 
Leave: 
 
	return 
 
TooMany: 
 
	set @name = 'DIAGRAM' 
	goto Leave 
"
"dt_getobjwithprop","P","True","/*
**	Retrieve the owner object(s) of a given property
*/
create procedure dbo.dt_getobjwithprop
	@property varchar(30),
	@value varchar(255)
as
	set nocount on

	if (@property is null) or (@property = '')
	begin
		raiserror('Must specify a property name.',-1,-1)
		return (1)
	end

	if (@value is null)
		select objectid id from dbo.dtproperties
			where property=@property

	else
		select objectid id from dbo.dtproperties
			where property=@property and value=@value
"
"dt_getobjwithprop_u","P","True","/*
**	Retrieve the owner object(s) of a given property
*/
create procedure dbo.dt_getobjwithprop_u
	@property varchar(30),
	@uvalue nvarchar(255)
as
	set nocount on

	if (@property is null) or (@property = '')
	begin
		raiserror('Must specify a property name.',-1,-1)
		return (1)
	end

	if (@uvalue is null)
		select objectid id from dbo.dtproperties
			where property=@property

	else
		select objectid id from dbo.dtproperties
			where property=@property and uvalue=@uvalue
"
"dt_getpropertiesbyid","P","True","/*
**	Retrieve properties by id's
**
**	dt_getproperties objid, null or '' -- retrieve all properties of the object itself
**	dt_getproperties objid, property -- retrieve the property specified
*/
create procedure dbo.dt_getpropertiesbyid
	@id int,
	@property varchar(64)
as
	set nocount on

	if (@property is null) or (@property = '')
		select property, version, value, lvalue
			from dbo.dtproperties
			where  @id=objectid
	else
		select property, version, value, lvalue
			from dbo.dtproperties
			where  @id=objectid and @property=property
"
"dt_getpropertiesbyid_u","P","True","/*
**	Retrieve properties by id's
**
**	dt_getproperties objid, null or '' -- retrieve all properties of the object itself
**	dt_getproperties objid, property -- retrieve the property specified
*/
create procedure dbo.dt_getpropertiesbyid_u
	@id int,
	@property varchar(64)
as
	set nocount on

	if (@property is null) or (@property = '')
		select property, version, uvalue, lvalue
			from dbo.dtproperties
			where  @id=objectid
	else
		select property, version, uvalue, lvalue
			from dbo.dtproperties
			where  @id=objectid and @property=property
"
"dt_getpropertiesbyid_vcs","P","True","create procedure dbo.dt_getpropertiesbyid_vcs
    @id       int,
    @property varchar(64),
    @value    varchar(255) = NULL OUT

as

    set nocount on

    select @value = (
        select value
                from dbo.dtproperties
                where @id=objectid and @property=property
                )

"
"dt_getpropertiesbyid_vcs_u","P","True","create procedure dbo.dt_getpropertiesbyid_vcs_u
    @id       int,
    @property varchar(64),
    @value    nvarchar(255) = NULL OUT

as

    set nocount on

    select @value = (
        select uvalue
                from dbo.dtproperties
                where @id=objectid and @property=property
                )

"
"dt_isundersourcecontrol","P","True","create proc dbo.dt_isundersourcecontrol
    @vchLoginName varchar(255) = '',
    @vchPassword  varchar(255) = '',
    @iWhoToo      int = 0 /* 0 => Just check project; 1 => get list of objs */

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId = 0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

declare @iReturnValue int
select @iReturnValue = 0

declare @iStreamObjectId int
select @iStreamObjectId   = 0

declare @vchTempText varchar(255)

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   varchar(255)
    declare @vchSourceSafeINI varchar(255)
    declare @vchServerName    varchar(255)
    declare @vchDatabaseName  varchar(255)
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if (@vchProjectName IS NULL) or (@vchSourceSafeINI  IS NULL) or (@vchServerName IS NULL) or (@vchDatabaseName IS NULL)
    begin
        RAISERROR('Not Under Source Control',16,-1)
        return
    end

    if @iWhoToo = 1
    begin

        /* Get List of Procs in the project */
        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAMethod @iObjectId,
                                    'GetListOfObjects',
                                    NULL,
                                    @vchProjectName,
                                    @vchSourceSafeINI,
                                    @vchServerName,
                                    @vchDatabaseName,
                                    @vchLoginName,
                                    @vchPassword

        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAGetProperty @iObjectId, 'GetStreamObject', @iStreamObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        create table #ObjectList (id int identity, vchObjectlist varchar(255))

        select @vchTempText = 'STUB'
        while @vchTempText IS NOT NULL
        begin
            exec @iReturn = sp_OAMethod @iStreamObjectId, 'GetStream', @iReturnValue OUT, @vchTempText OUT
            if @iReturn <> 0 GOTO E_OAError

            if (@vchTempText IS NOT NULL) insert into #ObjectList (vchObjectlist ) select @vchTempText
        end

        select vchObjectlist from #ObjectList order by id
    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    goto CleanUp


"
"dt_isundersourcecontrol_u","P","True","create proc dbo.dt_isundersourcecontrol_u
    @vchLoginName nvarchar(255) = '',
    @vchPassword  nvarchar(255) = '',
    @iWhoToo      int = 0 /* 0 => Just check project; 1 => get list of objs */

as

	set nocount on

	declare @iReturn int
	declare @iObjectId int
	select @iObjectId = 0

	declare @VSSGUID nvarchar(100)
	select @VSSGUID = N'SQLVersionControl.VCS_SQL'

	declare @iReturnValue int
	select @iReturnValue = 0

	declare @iStreamObjectId int
	select @iStreamObjectId   = 0

	declare @vchTempText nvarchar(255)

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   nvarchar(255)
    declare @vchSourceSafeINI nvarchar(255)
    declare @vchServerName    nvarchar(255)
    declare @vchDatabaseName  nvarchar(255)
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if (@vchProjectName IS NULL) or (@vchSourceSafeINI  IS NULL) or (@vchServerName IS NULL) or (@vchDatabaseName IS NULL)
    begin
        RAISERROR(N'Not Under Source Control',16,-1)
        return
    end

    if @iWhoToo = 1
    begin

        /* Get List of Procs in the project */
        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAMethod @iObjectId,
                                    N'GetListOfObjects',
                                    NULL,
                                    @vchProjectName,
                                    @vchSourceSafeINI,
                                    @vchServerName,
                                    @vchDatabaseName,
                                    @vchLoginName,
                                    @vchPassword

        if @iReturn <> 0 GOTO E_OAError

        exec @iReturn = sp_OAGetProperty @iObjectId, N'GetStreamObject', @iStreamObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        create table #ObjectList (id int identity, vchObjectlist nvarchar(255))

        select @vchTempText = N'STUB'
        while @vchTempText IS NOT NULL
        begin
            exec @iReturn = sp_OAMethod @iStreamObjectId, N'GetStream', @iReturnValue OUT, @vchTempText OUT
            if @iReturn <> 0 GOTO E_OAError

            if (@vchTempText IS NOT NULL) insert into #ObjectList (vchObjectlist ) select @vchTempText
        end

        select vchObjectlist from #ObjectList order by id
    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    goto CleanUp


"
"dt_removefromsourcecontrol","P","True","create procedure dbo.dt_removefromsourcecontrol

as

    set nocount on

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    exec dbo.dt_droppropertiesbyid @iPropertyObjectId, null

    /* -1 is returned by dt_droppopertiesbyid */
    if @@error <> 0 and @@error <> -1 return 1

    return 0


"
"dt_setpropertybyid","P","True","/*
**	If the property already exists, reset the value; otherwise add property
**		id -- the id in sysobjects of the object
**		property -- the name of the property
**		value -- the text value of the property
**		lvalue -- the binary value of the property (image)
*/
create procedure dbo.dt_setpropertybyid
	@id int,
	@property varchar(64),
	@value varchar(255),
	@lvalue image
as
	set nocount on
	declare @uvalue nvarchar(255) 
	set @uvalue = convert(nvarchar(255), @value) 
	if exists (select * from dbo.dtproperties 
			where objectid=@id and property=@property)
	begin
		--
		-- bump the version count for this row as we update it
		--
		update dbo.dtproperties set value=@value, uvalue=@uvalue, lvalue=@lvalue, version=version+1
			where objectid=@id and property=@property
	end
	else
	begin
		--
		-- version count is auto-set to 0 on initial insert
		--
		insert dbo.dtproperties (property, objectid, value, uvalue, lvalue)
			values (@property, @id, @value, @uvalue, @lvalue)
	end

"
"dt_setpropertybyid_u","P","True","/*
**	If the property already exists, reset the value; otherwise add property
**		id -- the id in sysobjects of the object
**		property -- the name of the property
**		uvalue -- the text value of the property
**		lvalue -- the binary value of the property (image)
*/
create procedure dbo.dt_setpropertybyid_u
	@id int,
	@property varchar(64),
	@uvalue nvarchar(255),
	@lvalue image
as
	set nocount on
	-- 
	-- If we are writing the name property, find the ansi equivalent. 
	-- If there is no lossless translation, generate an ansi name. 
	-- 
	declare @avalue varchar(255) 
	set @avalue = null 
	if (@uvalue is not null) 
	begin 
		if (convert(nvarchar(255), convert(varchar(255), @uvalue)) = @uvalue) 
		begin 
			set @avalue = convert(varchar(255), @uvalue) 
		end 
		else 
		begin 
			if 'DtgSchemaNAME' = @property 
			begin 
				exec dbo.dt_generateansiname @avalue output 
			end 
		end 
	end 
	if exists (select * from dbo.dtproperties 
			where objectid=@id and property=@property)
	begin
		--
		-- bump the version count for this row as we update it
		--
		update dbo.dtproperties set value=@avalue, uvalue=@uvalue, lvalue=@lvalue, version=version+1
			where objectid=@id and property=@property
	end
	else
	begin
		--
		-- version count is auto-set to 0 on initial insert
		--
		insert dbo.dtproperties (property, objectid, value, uvalue, lvalue)
			values (@property, @id, @avalue, @uvalue, @lvalue)
	end
"
"dt_validateloginparams","P","True","create proc dbo.dt_validateloginparams
    @vchLoginName  varchar(255),
    @vchPassword   varchar(255)
as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchSourceSafeINI varchar(255)
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT

    exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
    if @iReturn <> 0 GOTO E_OAError

    exec @iReturn = sp_OAMethod @iObjectId,
                                'ValidateLoginParams',
                                NULL,
                                @sSourceSafeINI = @vchSourceSafeINI,
                                @sLoginName = @vchLoginName,
                                @sPassword = @vchPassword
    if @iReturn <> 0 GOTO E_OAError

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    GOTO CleanUp


"
"dt_validateloginparams_u","P","True","create proc dbo.dt_validateloginparams_u
    @vchLoginName  nvarchar(255),
    @vchPassword   nvarchar(255)
as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID nvarchar(100)
select @VSSGUID = N'SQLVersionControl.VCS_SQL'

    declare @iPropertyObjectId int
    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchSourceSafeINI nvarchar(255)
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT

    exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
    if @iReturn <> 0 GOTO E_OAError

    exec @iReturn = sp_OAMethod @iObjectId,
                                N'ValidateLoginParams',
                                NULL,
                                @sSourceSafeINI = @vchSourceSafeINI,
                                @sLoginName = @vchLoginName,
                                @sPassword = @vchPassword
    if @iReturn <> 0 GOTO E_OAError

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    GOTO CleanUp


"
"dt_vcsenabled","P","True","create proc dbo.dt_vcsenabled

as

set nocount on

declare @iObjectId int
select @iObjectId = 0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

    declare @iReturn int
    exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT
    if @iReturn <> 0 raiserror('', 16, -1) /* Can't Load Helper DLLC */


"
"dt_verstamp006","P","True","/*
**	This procedure returns the version number of the stored
**    procedures used by the Microsoft Visual Database Tools.
**    Current version is 7.0.00.
*/
create procedure dbo.dt_verstamp006
as
	select 7000
"
"dt_whocheckedout","P","True","create proc dbo.dt_whocheckedout
        @chObjectType  char(4),
        @vchObjectName varchar(255),
        @vchLoginName  varchar(255),
        @vchPassword   varchar(255)

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID varchar(100)
select @VSSGUID = 'SQLVersionControl.VCS_SQL'

    declare @iPropertyObjectId int

    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   varchar(255)
    declare @vchSourceSafeINI varchar(255)
    declare @vchServerName    varchar(255)
    declare @vchDatabaseName  varchar(255)
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        declare @vchReturnValue varchar(255)
        select @vchReturnValue = ''

        exec @iReturn = sp_OAMethod @iObjectId,
                                    'WhoCheckedOut',
                                    @vchReturnValue OUT,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sObjectName = @vchObjectName,
                                    @sServerName = @vchServerName,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword

        if @iReturn <> 0 GOTO E_OAError

        select @vchReturnValue

    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror @iObjectId, @iReturn
    GOTO CleanUp


"
"dt_whocheckedout_u","P","True","create proc dbo.dt_whocheckedout_u
        @chObjectType  char(4),
        @vchObjectName nvarchar(255),
        @vchLoginName  nvarchar(255),
        @vchPassword   nvarchar(255)

as

set nocount on

declare @iReturn int
declare @iObjectId int
select @iObjectId =0

declare @VSSGUID nvarchar(100)
select @VSSGUID = N'SQLVersionControl.VCS_SQL'

    declare @iPropertyObjectId int

    select @iPropertyObjectId = (select objectid from dbo.dtproperties where property = 'VCSProjectID')

    declare @vchProjectName   nvarchar(255)
    declare @vchSourceSafeINI nvarchar(255)
    declare @vchServerName    nvarchar(255)
    declare @vchDatabaseName  nvarchar(255)
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSProject',       @vchProjectName   OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSourceSafeINI', @vchSourceSafeINI OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLServer',     @vchServerName    OUT
    exec dbo.dt_getpropertiesbyid_vcs_u @iPropertyObjectId, 'VCSSQLDatabase',   @vchDatabaseName  OUT

    if @chObjectType = 'PROC'
    begin
        exec @iReturn = sp_OACreate @VSSGUID, @iObjectId OUT

        if @iReturn <> 0 GOTO E_OAError

        declare @vchReturnValue nvarchar(255)
        select @vchReturnValue = ''

        exec @iReturn = sp_OAMethod @iObjectId,
                                    N'WhoCheckedOut',
                                    @vchReturnValue OUT,
                                    @sProjectName = @vchProjectName,
                                    @sSourceSafeINI = @vchSourceSafeINI,
                                    @sObjectName = @vchObjectName,
                                    @sServerName = @vchServerName,
                                    @sDatabaseName = @vchDatabaseName,
                                    @sLoginName = @vchLoginName,
                                    @sPassword = @vchPassword

        if @iReturn <> 0 GOTO E_OAError

        select @vchReturnValue

    end

CleanUp:
    return

E_OAError:
    exec dbo.dt_displayoaerror_u @iObjectId, @iReturn
    GOTO CleanUp


"
"V_Arqueo","V","False","CREATE VIEW dbo.V_Arqueo
AS
SELECT     dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, dbo.T_Arqueo.IdUsuarioArqueo, 
                      dbo.S_Usuario.Descripcion, dbo.T_Arqueo.MontoApertura, dbo.T_Arqueo.Obs, dbo.T_Arqueo.TipoEstado
FROM         dbo.T_Arqueo LEFT OUTER JOIN
                      dbo.S_Usuario ON dbo.T_Arqueo.IdUsuarioArqueo = dbo.S_Usuario.IdUsuario
"
"V_ArqueoIE","V","False","CREATE VIEW dbo.V_ArqueoIE
AS
SELECT     'E' AS TipoArqueo, IdArqueo, IdOtroEgreso, NroComprobante, Fecha, Proveedor, RUC, TotalGral * - 1 AS TotalFactura, TotalGral * - 1 AS TotalGral, 'C' AS TipoFactura, 
                      Obs, TipoEstado, 'S' AS TipoImpresion, IdUsuario
FROM         dbo.V_OtroEgreso
UNION ALL
SELECT     'I' AS TipoArqueo, IdArqueo, IdFacturaCliente, NroFacturaCliente, Fecha, Descripcion, RUC, TotalGral AS TotalFactura, 
                      CASE WHEN dbo.V_FacturaCliente.TipoFactura = 'C' THEN dbo.V_FacturaCliente.TotalGral ELSE 0 END AS TotalGral, TipoFactura, Obs, TipoEstado, TipoImpresion, 
                      IdUsuario
FROM         dbo.V_FacturaCliente
"
"V_Cuota","V","False","CREATE VIEW dbo.V_Cuota
AS
SELECT     dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdCliente, 
                      dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha, dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, 
                      dbo.T_FacturaClienteCuota.TipoEstado, dbo.T_FacturaClienteCuota.FechaReg AS Descripcion
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteCuota.IdFacturaCliente
"
"V_DevolucionClienteDetalle","V","False","CREATE VIEW dbo.V_DevolucionClienteDetalle
AS
SELECT     dbo.T_DevolucionCliente.IdDevolucionCliente, dbo.T_DevolucionCliente.NroDevolucionCliente, dbo.T_DevolucionCliente.Fecha, 
                      dbo.T_DevolucionCliente.IdCliente, 
                      dbo.T_DevolucionClienteDetalle.Cantidad * dbo.T_DevolucionClienteDetalle.PrecioUnitario - dbo.T_DevolucionClienteDetalle.Cantidad * dbo.T_DevolucionClienteDetalle.PrecioUnitarioC
                       AS TotalGral
FROM         dbo.T_DevolucionCliente INNER JOIN
                      dbo.T_DevolucionClienteDetalle ON dbo.T_DevolucionCliente.IdDevolucionCliente = dbo.T_DevolucionClienteDetalle.IdDevolucionCliente CROSS JOIN
                      dbo.V_FacturaCliente
"
"V_Egreso","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     dbo.V_EgresoFacturaProveedor.*
FROM         dbo.V_EgresoFacturaProveedor
UNION ALL
SELECT     dbo.V_EgresoOtroEgreso.*
FROM         dbo.V_EgresoOtroEgreso
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorCheque.*
FROM         dbo.V_EgresoPagoProveedorCheque
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorEfectivo.*
FROM         dbo.V_EgresoPagoProveedorEfectivo
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorNotaCredito.*
FROM         dbo.V_EgresoPagoProveedorNotaCredito
"
"V_EgresoFacturaProveedor","V","False","CREATE VIEW dbo.V_EgresoPagoProveedorEfectivo
AS
SELECT     'E' AS TipoTransaccion, 'CC' AS TipoEgreso, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.FechaCanc, '0' AS NroAuxiliar, 
                      dbo.M_Proveedor.Descripcion, dbo.V_FacturaProveedor.TipoEstado, dbo.V_FacturaProveedor.TotalGral
FROM         dbo.V_FacturaProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.V_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor
WHERE     (dbo.V_FacturaProveedor.TipoFactura = 'C') AND (dbo.V_FacturaProveedor.TipoEstado = 'S')
"
"V_EgresoOtroEgreso","V","False","CREATE VIEW dbo.V_EgresoOtroEgreso
AS
SELECT     'E' AS TipoTransaccion, 'OE' AS TipoEgreso, NroComprobante, Fecha, '0' AS NorAuxiliar, Descripcion, TipoEstado, TotalGral
FROM         dbo.T_OtroEgreso
"
"V_EgresoPagoProveedorCheque","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     'E' AS TipoTransaccion, 'PC' AS TipoEgreso, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, 
                      dbo.T_PagoProveedorCheque.NroCheque, dbo.M_Proveedor.Descripcion, dbo.T_PagoProveedorCheque.TipoEstado, 
                      dbo.T_PagoProveedorCheque.MontoCheque
FROM         dbo.T_PagoProveedor INNER JOIN
                      dbo.T_PagoProveedorCheque ON dbo.T_PagoProveedor.IdPagoProveedor = dbo.T_PagoProveedorCheque.IdPagoProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor
"
"V_EgresoPagoProveedorEfectivo","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     'E' AS TipoTransaccion, 'PE' AS TipoEgreso, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, '0' AS NroAuxiliar, 
                      dbo.M_Proveedor.Descripcion, 'S' AS TipoEstado, dbo.T_PagoProveedor.MontoEfectivo
FROM         dbo.T_PagoProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor
"
"V_EgresoPagoProveedorNotaCredito","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     'I' AS TipoTransaccion, 'PN' AS TipoIngreso, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, 
                      dbo.V_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.M_Proveedor.Descripcion, dbo.V_NotaCreditoProveedor.TipoEstado, 
                      dbo.V_NotaCreditoProveedor.TotalGral
FROM         dbo.T_PagoProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN
                      dbo.T_PagoProveedorNotaCredito ON dbo.T_PagoProveedor.IdPagoProveedor = dbo.T_PagoProveedorNotaCredito.IdPagoProveedor INNER JOIN
                      dbo.V_NotaCreditoProveedor ON dbo.T_PagoProveedorNotaCredito.IdNotaCreditoProveedor = dbo.V_NotaCreditoProveedor.IdNotaCreditoProveedor
"
"V_FacturaCliente","V","False","CREATE VIEW dbo.V_FacturaCliente
AS
SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, 
                      dbo.T_FacturaCliente.IdCliente, CASE WHEN dbo.T_FacturaCliente.TipoEstado = 'A' THEN 0 ELSE SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) 
                      END AS TotalGral, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta, dbo.T_FacturaCliente.CantidadCuota, dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC, 
                      dbo.T_FacturaCliente.Obs, dbo.T_FacturaCliente.IdArqueo, dbo.T_FacturaCliente.TipoImpresion, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente, 
                      dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta, dbo.T_FacturaCliente.CantidadCuota, dbo.T_FacturaCliente.IdArqueo, 
                      dbo.M_Cliente.Descripcion, dbo.T_FacturaCliente.Obs, dbo.M_Cliente.RUC, dbo.T_FacturaCliente.TipoImpresion, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg
"
"V_FacturaClienteCuota","V","False","CREATE VIEW [dbo].[V_FacturaClienteCuota]
AS
SELECT     dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_FacturaCliente.IdFacturaCliente, 
                      dbo.T_FacturaCliente.NroFacturaCliente, dbo.M_Cliente.Descripcion, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha, 
                      dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, dbo.T_FacturaClienteCuota.TipoEstado, 
                      dbo.T_PagoClienteFactura.IdPagoCliente, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha AS FechaRec
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_PagoClienteFactura.IdFacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.T_PagoCliente ON dbo.T_PagoClienteFactura.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente RIGHT OUTER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_PagoClienteFactura.IdFacturaClienteCuota = dbo.T_FacturaClienteCuota.IdFacturaClienteCuota

"
"V_FacturaClienteCuotaDiasAtraso","V","False","CREATE VIEW [dbo].[V_FacturaClienteCuotaDiasAtraso]
AS
SELECT     IdFacturaClienteCuota, DATEDIFF(day, Fecha, GETDATE()) AS DiasAtraso
FROM         dbo.T_FacturaClienteCuota
WHERE     (TipoEstado = 'N') AND (DATEDIFF(day, Fecha, GETDATE()) > 0)

"
"V_FacturaClienteCuotaIntereses","V","False","CREATE VIEW [dbo].[V_FacturaClienteCuotaIntereses]
AS
SELECT     TOP (100) PERCENT dbo.V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_FacturaClienteCuota.NroCuota, 
                      dbo.T_FacturaClienteCuota.Fecha, dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, 
                      dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso, dbo.T_FacturaClienteCuota.MontoCuota * 0.03 AS InteresMoratorio, 
                      dbo.T_FacturaClienteCuota.MontoCuota * 0.002 * dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso AS InteresPunitorio
FROM         dbo.T_FacturaClienteCuota RIGHT OUTER JOIN
                      dbo.V_FacturaClienteCuotaDiasAtraso ON dbo.T_FacturaClienteCuota.IdFacturaClienteCuota = dbo.V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota
ORDER BY dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso

"
"V_FacturaClienteDetalle","V","False","CREATE VIEW dbo.V_FacturaClienteDetalle
AS
SELECT     dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.IdCliente, 
                      dbo.T_FacturaCliente.IdVendedor, dbo.T_FacturaClienteDetalle.Cantidad, dbo.T_FacturaClienteDetalle.IdProducto, 
                      dbo.T_FacturaClienteDetalle.IdImpuesto, dbo.T_FacturaClienteDetalle.PrecioVenta, dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, 
                      dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.PrecioCompra, dbo.T_FacturaCliente.TipoEstado
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
"
"V_FacturaClienteDetalleP","V","False","CREATE VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT     dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad,   dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.M_Impuesto.Descripcion AS DescripcionImpuesto, dbo.T_FacturaClienteDetalle.PrecioUnitario,   dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario AS TotalGral, dbo.T_FacturaClienteDetalle.IdNotaRemisionDetalle,   dbo.T_FacturaClienteDetalle.IdProducto , dbo.T_FacturaClienteDetalle.IdUsuario, dbo.T_FacturaClienteDetalle.FechaReg   FROM         dbo.T_FacturaClienteDetalle INNER JOIN   dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN  dbo.M_Impuesto ON dbo.T_FacturaClienteDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto "
"V_FacturaClienteIVA","V","False","CREATE VIEW dbo.V_FacturaClienteIVA
AS
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         dbo.V_FacturaClienteIVA105
GROUP BY IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor
"
"V_FacturaClienteIVA105","V","False","CREATE VIEW dbo.V_FacturaClienteIVA105 AS SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,  dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, TotalGral10 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.1)) ELSE 0 END, TotalGral5 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.05)) ELSE 0 END, TotalGralE = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) ELSE 0 END, TotalCosto = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.1)) WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05)) WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END FROM         dbo.T_FacturaCliente INNER JOIN dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.IdImpuesto"
"V_FacturaClientePago","V","False","CREATE VIEW dbo.V_FacturaClientePago
AS
SELECT     dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaCliente.TotalGral, 
                      dbo.V_FacturaClienteSaldo.Saldo, dbo.V_FacturaCliente.IdCliente, dbo.V_FacturaCliente.CantidadCuota
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.V_FacturaClienteSaldo ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente
WHERE     (dbo.V_FacturaCliente.TipoEstado <> 'S') AND (dbo.V_FacturaCliente.TipoEstado <> 'A')
"
"V_FacturaClienteProducto","V","False","CREATE VIEW dbo.V_FacturaClienteProducto
AS
SELECT     dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, SUM(dbo.T_FacturaClienteDetalle.Cantidad) 
                      AS Cantidad, SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, 
                      TotalGral10 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario
                       / 1.1)) ELSE 0 END, 
                      TotalGral5 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario
                       / 1.5)) ELSE 0 END, 
                      TotalGralE = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)
                       ELSE 0 END, 
                      TotalCosto = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaClienteDetalle.IdImpuesto
"
"V_FacturaClienteSaldo","V","False","CREATE VIEW dbo.V_FacturaClienteSaldo
AS
SELECT     dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.TotalGral, SUM(dbo.T_PagoClienteFactura.Importe) AS TotalPagado, 
                      'Saldo' = CASE WHEN dbo.V_FacturaCliente.TotalGral - SUM(dbo.T_PagoClienteFactura.Importe) IS NULL 
                      THEN dbo.V_FacturaCliente.TotalGral ELSE dbo.V_FacturaCliente.TotalGral - SUM(dbo.T_PagoClienteFactura.Importe) END
FROM         dbo.T_PagoClienteFactura RIGHT OUTER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
WHERE     dbo.V_FacturaCliente.TipoEstado = 'N'
GROUP BY dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.TotalGral
"
"V_FacturaNotaCreditoIG","V","False","CREATE VIEW dbo.V_FacturaNotaCreditoIG
AS
SELECT     dbo.V_UnionFacturaNotaCreditoIVA.IdFacturaCliente, dbo.V_UnionFacturaNotaCreditoIVA.NroFacturaCliente, 
                      dbo.V_UnionFacturaNotaCreditoIVA.TipoFactura, dbo.V_UnionFacturaNotaCreditoIVA.Fecha, dbo.V_UnionFacturaNotaCreditoIVA.TipoEstado, 
                      dbo.M_Cliente.Descripcion, dbo.V_UnionFacturaNotaCreditoIVA.TotalGral, dbo.V_UnionFacturaNotaCreditoIVA.TotalGral10, 
                      dbo.V_UnionFacturaNotaCreditoIVA.TotalGral5, dbo.V_UnionFacturaNotaCreditoIVA.TotalGralE, dbo.V_UnionFacturaNotaCreditoIVA.TotalCosto
FROM         dbo.V_UnionFacturaNotaCreditoIVA LEFT OUTER JOIN
                      dbo.M_Cliente ON dbo.V_UnionFacturaNotaCreditoIVA.IdCliente = dbo.M_Cliente.IdCliente
"
"V_FacturaNotaCreditoOtroEgreso","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     IdOtroEgreso, NroComprobante, TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral, Total10, Total5, TotalE, CostoTotal
FROM         dbo.V_OtroEgresoIG
UNION ALL
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, Descripcion, TotalGral, TotalGral10, TotalGral5, TotalGralE, TotalCosto
FROM         dbo.V_FacturaNotaCreditoIG
"
"V_FacturaProveedor","V","False","CREATE VIEW dbo.V_FacturaProveedor
AS
SELECT     TOP 100 PERCENT dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, 
                      dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.IdProveedor, 
                      SUM(dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario) AS TotalGral, dbo.T_FacturaProveedor.FechaCanc, 
                      dbo.T_FacturaProveedor.IdCondicionVenta
FROM         dbo.T_FacturaProveedor INNER JOIN
                      dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor
GROUP BY dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.TipoFactura, 
                      dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.TipoEstado, 
                      dbo.T_FacturaProveedor.FechaCanc, dbo.T_FacturaProveedor.IdCondicionVenta
ORDER BY dbo.T_FacturaProveedor.IdFacturaProveedor
"
"V_FacturaProveedorDetalle","V","False","CREATE VIEW dbo.V_FacturaProveedorDetalle
AS
SELECT     dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, 
                      dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.IdProducto, 
                      dbo.T_FacturaProveedorDetalle.IdImpuesto, dbo.T_FacturaProveedorDetalle.PrecioUnitario, 
                      dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, dbo.T_FacturaProveedor.TipoEstado
FROM         dbo.T_FacturaProveedor INNER JOIN
                      dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor
"
"V_FacturaProveedorPago","V","False","CREATE VIEW [dbo].[V_FacturaProveedorPago] AS SELECT     dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha, dbo.V_FacturaProveedor.TotalGral, dbo.V_FacturaProveedorSaldo.Saldo , dbo.V_FacturaProveedor.IdProveedor FROM         dbo.V_FacturaProveedor INNER JOIN  dbo.V_FacturaProveedorSaldo ON dbo.V_FacturaProveedor.IdFacturaProveedor = dbo.V_FacturaProveedorSaldo.IdFacturaProveedor WHERE     (dbo.V_FacturaProveedor.TipoEstado <> 'S') AND (dbo.V_FacturaProveedor.TipoEstado <> 'A')"
"V_FacturaProveedorSaldo","V","False","CREATE VIEW dbo.V_FacturaProveedorSaldo
AS
SELECT     dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.TotalGral, SUM(dbo.T_PagoProveedorFactura.Importe) AS TotalPagado, 
                      'Saldo' = CASE WHEN dbo.V_FacturaProveedor.TotalGral - SUM(dbo.T_PagoProveedorFactura.Importe) IS NULL 
                      THEN dbo.V_FacturaProveedor.TotalGral ELSE dbo.V_FacturaProveedor.TotalGral - SUM(dbo.T_PagoProveedorFactura.Importe) END
FROM         dbo.T_PagoProveedorFactura RIGHT OUTER JOIN
                      dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor
GROUP BY dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.TotalGral
"
"V_FiltroEspecialAjustePositivo","V","False","CREATE VIEW [dbo].[V_FiltroEspecialAjustePositivo]
AS
SELECT     dbo.T_AjustePositivo.IdAjustePositivo, dbo.T_AjustePositivo.NroAjustePositivo, dbo.T_AjustePositivo.Fecha, dbo.M_TipoAjustePositivo.Descripcion, 
                      dbo.T_AjustePositivo.Descripcion AS DescripcionAjustePositivo, dbo.T_AjustePositivoDetalle.Cantidad, dbo.M_Producto.CodigoBarra, 
                      dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.T_AjustePositivoDetalle.PrecioUnitario, dbo.T_AjustePositivo.FechaReg
FROM         dbo.T_AjustePositivo INNER JOIN
                      dbo.T_AjustePositivoDetalle ON dbo.T_AjustePositivo.IdAjustePositivo = dbo.T_AjustePositivoDetalle.IdAjustePositivo INNER JOIN
                      dbo.M_Producto ON dbo.T_AjustePositivoDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN
                      dbo.M_TipoAjustePositivo ON dbo.T_AjustePositivo.IdTipoAjustePositivo = dbo.M_TipoAjustePositivo.IdTipoAjustePositivo
GROUP BY dbo.T_AjustePositivo.IdAjustePositivo, dbo.T_AjustePositivo.NroAjustePositivo, dbo.T_AjustePositivo.Fecha, dbo.M_TipoAjustePositivo.Descripcion, 
                      dbo.T_AjustePositivo.Descripcion, dbo.T_AjustePositivoDetalle.Cantidad, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, 
                      dbo.T_AjustePositivoDetalle.PrecioUnitario, dbo.T_AjustePositivo.FechaReg

"
"V_FiltroEspecialFacturaCliente","V","False","CREATE VIEW dbo.V_FiltroEspecialFacturaCliente
AS
SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, 
                      dbo.M_Cliente.Descripcion AS Cliente, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaClienteDetalle.Cantidad, dbo.T_FacturaClienteDetalle.PrecioUnitario, 
                      CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario END AS TotalGral, 
                      dbo.S_Usuario.Descripcion AS Usuario, dbo.M_Vendedor.Descripcion AS Vendedor, dbo.M_TipoProducto.Descripcion AS TipoProducto, 
                      dbo.M_Marca.Descripcion AS Marca, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.FechaReg, dbo.M_Cliente.RUC, 
                      dbo.M_Cliente.Telefono, dbo.M_Cliente.Direccion, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaCliente.CantidadCuota
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN
                      dbo.M_CondicionVenta ON dbo.T_FacturaCliente.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta LEFT OUTER JOIN
                      dbo.S_Usuario ON dbo.T_FacturaCliente.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN
                      dbo.M_Vendedor ON dbo.T_FacturaCliente.IdVendedor = dbo.M_Vendedor.IdVendedor LEFT OUTER JOIN
                      dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN
                      dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca
"
"V_FiltroEspecialFacturaProveedor","V","False","CREATE VIEW [dbo].[V_FiltroEspecialFacturaProveedor] AS SELECT     dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, dbo.M_Proveedor.Descripcion, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaProveedor.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario END, dbo.S_Usuario.Descripcion AS Usuario, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.FechaCanc, dbo.M_Proveedor.RUC, dbo.M_Proveedor.Direccion, dbo.M_Proveedor.Telefono, dbo.T_FacturaProveedor.IdUsuario, dbo.T_FacturaProveedor.FechaReg FROM         dbo.T_FacturaProveedor INNER JOIN dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor INNER JOIN dbo.M_Producto ON dbo.T_FacturaProveedorDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN dbo.M_Proveedor ON dbo.T_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN dbo.S_Usuario ON dbo.T_FacturaProveedor.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca LEFT OUTER JOIN dbo.M_CondicionVenta ON dbo.T_FacturaProveedor.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta"
"V_FiltroEspecialPagoCliente","V","False","CREATE VIEW [dbo].[V_FiltroEspecialPagoCliente]
AS
SELECT     dbo.T_PagoCliente.IdPagoCliente, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, dbo.M_Cliente.Descripcion AS Cliente, 
                      dbo.T_PagoClienteFactura.Importe AS TotalGral, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha AS FechaFactura, 
                      dbo.V_FacturaCliente.TipoEstado, dbo.V_FacturaCliente.TotalGral AS TotalGralFactura, dbo.V_FacturaCliente.FechaCanc, dbo.T_PagoCliente.IdUsuario, 
                      dbo.T_PagoCliente.FechaReg, 1 AS Cantidad, dbo.T_PagoClienteFactura.InteresMoratorio, dbo.T_PagoClienteFactura.InteresPunitorio
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteFactura.IdPagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente

"
"V_FiltroEspecialPagoProveedor","V","False","CREATE VIEW V_FiltroEspecialPagoProveedor AS SELECT     dbo.T_PagoProveedor.IdPagoProveedor, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, dbo.M_Proveedor.Descripcion AS Proveedor, dbo.T_PagoProveedorFactura.Importe AS TotalGral, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha AS FechaFactura, dbo.V_FacturaProveedor.TipoEstado, dbo.V_FacturaProveedor.TotalGral AS TotalGralFactura, dbo.V_FacturaProveedor.FechaCanc, dbo.T_PagoProveedor.IdUsuario, dbo.T_PagoProveedor.FechaReg, 1 AS Cantidad FROM         dbo.T_PagoProveedor INNER JOIN dbo.T_PagoProveedorFactura ON dbo.T_PagoProveedor.IdPagoProveedor = dbo.T_PagoProveedorFactura.IdPagoProveedor INNER JOIN dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor"
"V_Ingreso","V","False","CREATE VIEW dbo.VIEW1
AS
SELECT     dbo.V_IngresoDevolucionCliente.*
FROM         dbo.V_IngresoDevolucionCliente
UNION ALL
SELECT     dbo.V_IngresoFacturaCliente.*
FROM         dbo.V_IngresoFacturaCliente
UNION ALL
SELECT     dbo.V_IngresoPagoClienteCheque.*
FROM         dbo.V_IngresoPagoClienteCheque
UNION ALL
SELECT     dbo.V_IngresoPagoClienteEfectivo.*
FROM         dbo.V_IngresoPagoClienteEfectivo
UNION ALL
SELECT     dbo.V_IngresoPagoClienteNotaCredito.*
FROM         dbo.V_IngresoPagoClienteNotaCredito
"
"V_IngresoDevolucionCliente","V","False","CREATE VIEW dbo.V_IngresoDevolucionCliente
AS
SELECT     'I' AS TipoTransaccion, 'DC' AS TipoIngreso, dbo.V_DevolucionClienteDetalle.NroDevolucionCliente, dbo.V_DevolucionClienteDetalle.Fecha, 
                      '0' AS NroAuxiliar, dbo.M_Cliente.Descripcion, 'S' AS TipoEstado, dbo.V_DevolucionClienteDetalle.TotalGral
FROM         dbo.V_DevolucionClienteDetalle INNER JOIN
                      dbo.M_Cliente ON dbo.V_DevolucionClienteDetalle.IdCliente = dbo.M_Cliente.IdCliente
"
"V_IngresoEgreso","V","False","CREATE VIEW dbo.V_IngresoEgreso
AS
SELECT     dbo.V_Ingreso.*
FROM         dbo.V_Ingreso
UNION ALL
SELECT     dbo.V_Egreso.*
FROM         dbo.V_Egreso
"
"V_IngresoFacturaCliente","V","False","CREATE VIEW dbo.V_IngresoFacturaCliente
AS
SELECT     'I' AS TipoTransaccion, 'VC' AS TipoIngreso, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.FechaCanc, '0' AS NroAuxiliar, 
                      dbo.M_Cliente.Descripcion, dbo.V_FacturaCliente.TipoEstado, dbo.V_FacturaCliente.TotalGral
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.V_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente
WHERE     (dbo.V_FacturaCliente.TipoFactura = 'C') AND (dbo.V_FacturaCliente.TipoEstado = 'S')
"
"V_IngresoPagoClienteCheque","V","False","CREATE VIEW dbo.V_IngresoPagoClienteCheque
AS
SELECT     'I' AS TipoTransaccion, 'PC' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, dbo.T_PagoClienteCheque.NroCheque, 
                      dbo.M_Cliente.Descripcion, dbo.T_PagoClienteCheque.TipoEstado, dbo.T_PagoClienteCheque.MontoCheque, dbo.T_PagoCliente.IdCliente, 
                      dbo.T_PagoClienteCheque.FechaVenc
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.T_PagoClienteCheque ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteCheque.IdPagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente
"
"V_IngresoPagoClienteEfectivo","V","False","CREATE VIEW dbo.V_IngrPagoClienteEfectivo
AS
SELECT     'I' AS TipoTransaccion, 'PE' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, '0' AS NroAuxiliar, dbo.M_Cliente.Descripcion, 
                      'S' AS TipoEstado, dbo.T_PagoCliente.MontoEfectivo
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente
"
"V_IngresoPagoClienteNotaCredito","V","False","CREATE VIEW dbo.V_IngrPagoClienteNotaCredito
AS
SELECT     'I' AS TipoTransaccion, 'PN' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, 
                      dbo.V_NotaCreditoCliente.NroNotaCreditoCliente, dbo.M_Cliente.Descripcion, dbo.V_NotaCreditoCliente.TipoEstado, 
                      dbo.V_NotaCreditoCliente.TotalGral
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.T_PagoClienteNotaCredito ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteNotaCredito.IdPagoCliente INNER JOIN
                      dbo.V_NotaCreditoCliente ON dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente = dbo.V_NotaCreditoCliente.IdNotaCreditoCliente
"
"V_NotaCreditoCliente","V","False","CREATE VIEW dbo.V_NotaCreditoCliente
AS
SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.Fecha, 
                      dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.TipoEstado, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) AS TotalGral
FROM         dbo.T_NotaCreditoCliente INNER JOIN
                      dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente
GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 
                      dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado
"
"V_NotaCreditoClienteIVA","V","False","CREATE VIEW dbo.V_NotaCreditoClienteIVA
AS
SELECT     IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         dbo.V_NotaCreditoClienteIVA105
GROUP BY IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor
"
"V_NotaCreditoClienteIVA105","V","False","CREATE VIEW dbo.V_NotaCreditoClienteIVA105 AS SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 'N' AS TipoFactura, dbo.T_NotaCreditoCliente.Fecha,  dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, TotalGral10 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario / 1.1)) * - 1 ELSE 0 END, TotalGral5 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario / 1.05)) * - 1 ELSE 0 END, TotalGralE = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 ELSE 0 END, TotalCosto = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.1)) * - 1 WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05)) * - 1 WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END FROM         dbo.T_NotaCreditoCliente INNER JOIN dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN dbo.T_FacturaClienteDetalle ON dbo.T_NotaCreditoClienteDetalle.IdProducto = dbo.T_FacturaClienteDetalle.IdProducto AND dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN dbo.T_FacturaCliente ON dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaCliente.IdFacturaCliente GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, dbo.T_NotaCreditoClienteDetalle.IdImpuesto "
"V_NotaCreditoClienteProducto","V","False","CREATE VIEW dbo.V_NotaCreditoClienteProducto
AS
SELECT     dbo.T_NotaCreditoClienteDetalle.IdProducto, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.TipoEstado, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad) * - 1 AS Cantidad, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, 
                      TotalGral10 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.1)) * - 1 ELSE 0 END, 
                      TotalGral5 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.5)) * - 1 ELSE 0 END, 
                      TotalGralE = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)
                       * - 1 ELSE 0 END, 
                      TotalCosto = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) * - 1 WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      * - 1 WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END
FROM         dbo.T_NotaCreditoCliente INNER JOIN
                      dbo.T_NotaCreditoClienteDetalle ON 
                      dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_NotaCreditoClienteDetalle.IdProducto = dbo.T_FacturaClienteDetalle.IdProducto AND 
                      dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN
                      dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente
GROUP BY dbo.T_NotaCreditoClienteDetalle.IdProducto, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.TipoEstado, 
                      dbo.T_NotaCreditoClienteDetalle.IdImpuesto
"
"V_NotaCreditoProveedor","V","False","CREATE VIEW dbo.V_NotaCreditoProveedor
AS
SELECT     dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.Fecha, 
                      dbo.T_NotaCreditoProveedor.IdProveedor, dbo.T_NotaCreditoProveedor.TipoEstado, 
                      SUM(dbo.T_NotaCreditoProveedorDetalle.Cantidad * dbo.T_NotaCreditoProveedorDetalle.PrecioUnitario) AS TotalGral
FROM         dbo.T_NotaCreditoProveedor INNER JOIN
                      dbo.T_NotaCreditoProveedorDetalle ON 
                      dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor = dbo.T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor
GROUP BY dbo.T_NotaCreditoProveedor.IdProveedor, dbo.T_NotaCreditoProveedor.Fecha, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, 
                      dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.TipoEstado
"
"V_OtroEgreso","V","False","CREATE VIEW dbo.V_OtroEgreso
AS
SELECT     TOP (100) PERCENT dbo.T_OtroEgreso.IdOtroEgreso, dbo.T_OtroEgreso.NroComprobante, dbo.T_OtroEgreso.Fecha, dbo.M_ProveedorEgreso.IdProveedorEgreso, 
                      dbo.M_ProveedorEgreso.Descripcion AS Proveedor, dbo.M_ProveedorEgreso.RUC, dbo.M_TipoEgreso.IdTipoGrupoEgreso, 
                      dbo.M_TipoGrupoEgreso.Descripcion AS TipoGrupoEgreso, dbo.T_OtroEgreso.IdTipoEgreso, dbo.M_TipoEgreso.Descripcion AS TipoEgreso, dbo.T_OtroEgreso.TotalE, 
                      dbo.T_OtroEgreso.Total5, dbo.T_OtroEgreso.Total10, dbo.T_OtroEgreso.TotalE + dbo.T_OtroEgreso.Total5 + dbo.T_OtroEgreso.Total10 AS TotalGral, 
                      dbo.T_OtroEgreso.Obs, dbo.T_OtroEgreso.TipoEstado, dbo.T_OtroEgreso.IdArqueo, dbo.T_OtroEgreso.IdUsuario, dbo.T_OtroEgreso.FechaReg
FROM         dbo.M_ProveedorEgreso INNER JOIN
                      dbo.T_OtroEgreso ON dbo.M_ProveedorEgreso.IdProveedorEgreso = dbo.T_OtroEgreso.IdProveedorEgreso LEFT OUTER JOIN
                      dbo.M_TipoGrupoEgreso RIGHT OUTER JOIN
                      dbo.M_TipoEgreso ON dbo.M_TipoGrupoEgreso.IdTipoGrupoEgreso = dbo.M_TipoEgreso.IdTipoGrupoEgreso ON 
                      dbo.T_OtroEgreso.IdTipoEgreso = dbo.M_TipoEgreso.IdTipoEgreso
ORDER BY dbo.T_OtroEgreso.Fecha DESC
"
"V_OtroEgresoIG","V","False","CREATE VIEW dbo.V_OtroEgresoIG
AS
SELECT     IdOtroEgreso, NroComprobante, 'E' AS TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral * - 1 AS TotalGral, Total10 / 1.1 * - 1 AS Total10, 
                      Total5 / 1.05 * - 1 AS Total5, TotalE * - 1 AS TotalE, 0 AS CostoTotal
FROM         dbo.V_OtroEgreso
"
"V_PagoClienteCheque","V","False","CREATE VIEW dbo.V_PagoClienteCheque
AS
SELECT     dbo.T_PagoCliente.IdPagoCliente, dbo.M_Banco.Descripcion, dbo.T_PagoClienteCheque.NroCheque, dbo.T_PagoClienteCheque.NroCuenta, 
                      dbo.T_PagoClienteCheque.FechaVenc, dbo.T_PagoClienteCheque.Librador, dbo.T_PagoClienteCheque.MontoCheque, 
                      dbo.T_PagoClienteCheque.TipoEstado
FROM         dbo.T_PagoClienteCheque INNER JOIN
                      dbo.T_PagoCliente ON dbo.T_PagoClienteCheque.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente INNER JOIN
                      dbo.M_Banco ON dbo.T_PagoClienteCheque.IdBanco = dbo.M_Banco.IdBanco
"
"V_PagoClienteCompleto","V","False","CREATE VIEW dbo.V_PagoClienteCompleto AS SELECT * From dbo.V_PagoClienteNC Union All SELECT     * From dbo.V_PagoClienteEF Union All SELECT     * From dbo.V_PagoClienteCQ Union All SELECT     * FROM         dbo.V_PagoClienteFC"
"V_PagoClienteCQ","V","False","CREATE VIEW dbo.V_PagoClienteCQ AS SELECT     'Q' AS Tipo, dbo.T_PagoClienteCheque.IdPagoClienteCheque, dbo.T_PagoClienteCheque.IdPagoCliente, dbo.M_Banco.Descripcion,  dbo.T_PagoClienteCheque.FechaVenc , dbo.T_PagoClienteCheque.MontoCheque FROM dbo.T_PagoClienteCheque INNER JOIN dbo.M_Banco ON dbo.T_PagoClienteCheque.IdBanco = dbo.M_Banco.IdBanco INNER JOIN  dbo.T_PagoCliente ON dbo.T_PagoClienteCheque.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente"
"V_PagoClienteEF","V","False","CREATE VIEW dbo.V_PagoClienteEF AS SELECT     'E' AS Tipo, IdPagoCliente AS IdPagoCliente2, IdPagoCliente, NroRecibo, Fecha, MontoEfectivo FROM         dbo.T_PagoCliente"
"V_PagoClienteFactura","V","False","CREATE VIEW [dbo].[V_PagoClienteFactura]
AS
SELECT     dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.V_FacturaCliente.IdFacturaCliente, 
                      dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaClienteSaldo.TotalGral, dbo.V_FacturaClienteSaldo.TotalPagado, 
                      dbo.V_FacturaClienteSaldo.Saldo, dbo.T_PagoClienteFactura.Importe, dbo.T_PagoClienteFactura.IdUsuario, dbo.T_PagoClienteFactura.FechaReg, 
                      dbo.T_PagoClienteFactura.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha AS FechaVencCuota, 
                      dbo.T_PagoClienteFactura.InteresMoratorio, dbo.T_PagoClienteFactura.InteresPunitorio, dbo.T_FacturaClienteCuota.MontoCuota, 
                      dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.T_PagoClienteFactura.IdFacturaCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_PagoClienteFactura.IdFacturaClienteCuota = dbo.T_FacturaClienteCuota.IdFacturaClienteCuota LEFT OUTER JOIN
                      dbo.V_FacturaClienteSaldo ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente

"
"V_PagoClienteFacturaA","V","False","CREATE VIEW dbo.V_PagoClienteNotaCredito
AS
SELECT     dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.V_FacturaCliente.NroFacturaCliente, 
                      dbo.V_FacturaCliente.TipoFactura, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaCliente.IdCliente, dbo.V_FacturaCliente.TotalGral
FROM         dbo.T_PagoClienteFactura INNER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
"
"V_PagoClienteFC","V","False","CREATE VIEW dbo.V_PagoClienteFC AS SELECT     'F' AS Tipo, dbo.V_PagoClienteFactura.IdPagoClienteFactura, dbo.V_PagoClienteFactura.IdPagoCliente, dbo.V_PagoClienteFactura.NroFacturaCliente,  dbo.V_PagoClienteFactura.Fecha , dbo.V_FacturaCliente.TotalGral FROM dbo.V_PagoClienteFactura INNER JOIN dbo.V_FacturaCliente ON dbo.V_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente"
"V_PagoClienteNC","V","False","CREATE VIEW dbo.V_PagoClienteNC AS SELECT     'N' AS Tipo, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente AS IdTransaccion, dbo.T_PagoClienteNotaCredito.IdPagoCliente,  dbo.V_NotaCreditoCliente.NroNotaCreditoCliente AS Descripcion, dbo.V_NotaCreditoCliente.Fecha, dbo.V_NotaCreditoCliente.TotalGral FROM dbo.V_NotaCreditoCliente INNER JOIN dbo.T_PagoClienteNotaCredito ON dbo.V_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente "
"V_PagoClienteNotaCredito","V","False","CREATE VIEW dbo.V_PagoClienteNotaCredito
AS
SELECT     dbo.T_PagoClienteNotaCredito.IdPagoClienteNotaCredito, dbo.T_PagoClienteNotaCredito.IdPagoCliente, dbo.V_NotaCreditoCliente.NroNotaCreditoCliente, dbo.V_NotaCreditoCliente.Fecha, 
                      dbo.V_NotaCreditoCliente.IdCliente, dbo.V_NotaCreditoCliente.TotalGral, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_PagoClienteNotaCredito.IdUsuario
FROM         dbo.T_PagoClienteNotaCredito INNER JOIN
                      dbo.V_NotaCreditoCliente ON dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente = dbo.V_NotaCreditoCliente.IdNotaCreditoCliente
"
"V_PagoProveedorFactura","V","False","CREATE VIEW dbo.V_PagoProveedorFactura
AS
SELECT     dbo.T_PagoProveedorFactura.IdPagoProveedorFactura, dbo.T_PagoProveedorFactura.IdPagoProveedor, dbo.V_FacturaProveedor.IdFacturaProveedor, 
                      dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha, dbo.V_FacturaProveedorSaldo.TotalGral, 
                      dbo.V_FacturaProveedorSaldo.TotalPagado, dbo.V_FacturaProveedorSaldo.Saldo, dbo.T_PagoProveedorFactura.Importe, 
                      dbo.T_PagoProveedorFactura.IdUsuario, dbo.T_PagoProveedorFactura.FechaReg
FROM         dbo.V_FacturaProveedor INNER JOIN
                      dbo.T_PagoProveedorFactura ON dbo.V_FacturaProveedor.IdFacturaProveedor = dbo.T_PagoProveedorFactura.IdFacturaProveedor INNER JOIN
                      dbo.V_FacturaProveedorSaldo ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedorSaldo.IdFacturaProveedor
"
"V_PagoProveedorFacturaA","V","False","CREATE VIEW dbo.V_PagoProveedorNotaCredito
AS
SELECT     dbo.T_PagoProveedorFactura.IdPagoProveedorFactura, dbo.T_PagoProveedorFactura.IdPagoProveedor, 
                      dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.TipoFactura, dbo.V_FacturaProveedor.Fecha, 
                      dbo.V_FacturaProveedor.IdProveedor, dbo.V_FacturaProveedor.TotalGral
FROM         dbo.T_PagoProveedorFactura INNER JOIN
                      dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor
"
"V_PagoProveedorNotaCredito","V","False","CREATE VIEW dbo.V_PagoProveedorNotaCredito
AS
SELECT     dbo.T_PagoProveedorNotaCredito.IdPagoProveedorNotaCredito, dbo.T_PagoProveedorNotaCredito.IdPagoProveedor, 
                      dbo.V_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.V_NotaCreditoProveedor.Fecha, dbo.V_NotaCreditoProveedor.IdProveedor, 
                      dbo.V_NotaCreditoProveedor.TotalGral, dbo.V_NotaCreditoProveedor.IdNotaCreditoProveedor
FROM         dbo.T_PagoProveedorNotaCredito INNER JOIN
                      dbo.V_NotaCreditoProveedor ON dbo.T_PagoProveedorNotaCredito.IdNotaCreditoProveedor = dbo.V_NotaCreditoProveedor.IdNotaCreditoProveedor
"
"V_TipoEgreso","V","False","CREATE VIEW dbo.V_TipoEgreso
AS
SELECT     TOP 100 PERCENT dbo.M_TipoEgreso.IdTipoEgreso, 
                      dbo.M_TipoEgreso.Descripcion + '  ==>>  ' + dbo.M_TipoGrupoEgreso.Descripcion AS TipoEgreso
FROM         dbo.M_TipoGrupoEgreso INNER JOIN
                      dbo.M_TipoEgreso ON dbo.M_TipoGrupoEgreso.IdTipoGrupoEgreso = dbo.M_TipoEgreso.IdTipoGrupoEgreso
ORDER BY dbo.M_TipoEgreso.Descripcion + '  ==>>  ' + dbo.M_TipoGrupoEgreso.Descripcion
"
"V_UnionFacturaNotaCreditoIVA","V","False","CREATE VIEW dbo.V_UnionFacturaNotaCreditoIVA
AS
SELECT     dbo.V_FacturaClienteIVA.*
FROM         dbo.V_FacturaClienteIVA
UNION ALL
SELECT     dbo.V_NotaCreditoClienteIVA.*
FROM         dbo.V_NotaCreditoClienteIVA
"
"V_UnionFacturaNotaCreditoProducto","V","False","CREATE VIEW dbo.V_UnionFacturaNotaCreditoProducto
AS
SELECT     dbo.V_FacturaClienteProducto.*
FROM         dbo.V_FacturaClienteProducto
UNION ALL
SELECT     dbo.V_NotaCreditoClienteProducto.*
FROM         dbo.V_NotaCreditoClienteProducto
"
```
