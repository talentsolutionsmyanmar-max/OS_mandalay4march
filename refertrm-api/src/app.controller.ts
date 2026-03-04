import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('API')
@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'API Status' })
  getStatus() {
    return { status: 'referTRM Marketing OS is running', version: '1.0.0' };
  }

  // Companies
  @Get('companies')
  @ApiOperation({ summary: 'Get all companies' })
  getCompanies() {
    return this.appService.getCompanies();
  }

  @Post('companies')
  @ApiOperation({ summary: 'Create company' })
  createCompany(@Body() data: { name: string; industry?: string }) {
    return this.appService.createCompany(data);
  }

  // Candidates
  @Get('candidates')
  @ApiOperation({ summary: 'Get all candidates' })
  getCandidates() {
    return this.appService.getCandidates();
  }

  @Post('candidates')
  @ApiOperation({ summary: 'Create candidate' })
  createCandidate(@Body() data: { firstName: string; lastName: string; email: string }) {
    return this.appService.createCandidate(data);
  }

  // Jobs
  @Get('jobs')
  @ApiOperation({ summary: 'Get all jobs' })
  getJobs() {
    return this.appService.getJobs();
  }

  @Post('jobs')
  @ApiOperation({ summary: 'Create job' })
  createJob(@Body() data: { title: string; companyId: string; description?: string }) {
    return this.appService.createJob(data);
  }

  // Content
  @Get('content')
  @ApiOperation({ summary: 'Get all content' })
  getContent() {
    return this.appService.getContent();
  }

  @Post('content')
  @ApiOperation({ summary: 'Create content' })
  createContent(@Body() data: { title: string; body?: string; type?: string }) {
    return this.appService.createContent(data);
  }

  // Stats
  @Get('stats')
  @ApiOperation({ summary: 'Get dashboard stats' })
  getStats() {
    return this.appService.getStats();
  }
}
